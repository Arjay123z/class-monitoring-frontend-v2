import { Bell, CirclePlay, Monitor } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useSession } from "../context/sessionContext";
import { useLab } from "../context/labContext";
import { useNotifications } from "../context/notificationContext";
import './TopBar.css'

function TopBar() {
    const { session } = useSession()
    const navigate = useNavigate() 
    const { pendingCount } = useNotifications()
    const { selectClass} = useLab()

    return (
        <div className="topbar">
            <div className="topbar-left">
                {session ? (
                    <>
                        <strong>{session.name}</strong>
                        <span className="topbar-chip">
                            <CirclePlay size={14} />
                            {session.type}
                        </span>
                        <span className="topbar-text">
                            {session.className}. {session.status}. Started by{' '}
                            {session.startedBy}
                        </span>
                    </>
                ) : (
                    <>
                    <strong>No active sessions</strong>
                    <span className="topbar-text">{selectClass?.name}</span>
                    </>
                )}
            </div>

            <div className="topbar-right">
                {session && (
                    <span className="topbar-chip">
                        <Monitor size={14} />
                        Monitoring active
                    </span>
                )}

                <button
                    type="button"
                    className="topbar-bell"
                    aria-label="Notifications"
                    onClick={() => navigate('/instructor/notifications')}
                >
                    <Bell size={18} />
                    {session?.type === 'Laboratory Activity' && pendingCount > 0 && (
                        <span className="topbar-badge">{pendingCount}</span>
                    )}
                </button>
            </div>
        </div>
    )
}

export default TopBar