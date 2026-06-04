import {
  Drawer, Box, List, ListItemButton, ListItemIcon, ListItemText,
  Typography, Divider, Avatar, Chip, Tooltip,
} from '@mui/material';
import {
  DashboardOutlined, ShowChartOutlined, AccountBalanceOutlined,
  SettingsOutlined, TrendingUp,
} from '@mui/icons-material';
import { useAuth } from '../context/AuthContext';

const NAV_ITEMS = [
  { label: 'Dashboard',   icon: <DashboardOutlined />,      active: true  },
  { label: 'Analytics',   icon: <ShowChartOutlined />,       soon: true    },
  { label: 'Investments', icon: <AccountBalanceOutlined />,  soon: true    },
  { label: 'Settings',    icon: <SettingsOutlined />                        },
];

function SidebarContent({ drawerWidth }) {
  const { username, logout } = useAuth();
  const initials = username ? username.slice(0, 2).toUpperCase() : 'U';

  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', height: '100%', py: 0 }}>
      {/* Brand */}
      <Box sx={{ px: 2.5, py: 3, display: 'flex', alignItems: 'center', gap: 1.5 }}>
        <Box sx={{
          width: 38, height: 38, borderRadius: '12px',
          background: 'linear-gradient(135deg, #00C853, #00BFA5)',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          boxShadow: '0 4px 12px rgba(0,200,83,0.3)',
        }}>
          <TrendingUp sx={{ color: 'white', fontSize: 20 }} />
        </Box>
        <Box>
          <Typography variant="body1" sx={{ fontWeight: 800, color: 'text.primary', lineHeight: 1.1, letterSpacing: '-0.02em' }}>
            Finance
          </Typography>
          <Typography variant="caption" sx={{ color: 'text.secondary', fontWeight: 600, letterSpacing: '0.06em', textTransform: 'uppercase' }}>
            Tracker Pro
          </Typography>
        </Box>
      </Box>

      <Divider sx={{ mx: 2 }} />

      {/* Nav */}
      <List sx={{ px: 1, py: 1.5, flex: 1 }}>
        {NAV_ITEMS.map((item) => (
          <Tooltip key={item.label} title={item.soon ? 'Coming soon' : ''} placement="right">
            <ListItemButton
              selected={item.active}
              disabled={item.soon}
              sx={{
                mb: 0.5,
                opacity: item.soon ? 0.5 : 1,
                '&.Mui-selected': {
                  bgcolor: 'rgba(0,200,83,0.1)',
                  '& .MuiListItemIcon-root': { color: '#00C853' },
                  '& .MuiListItemText-primary': { color: '#009624', fontWeight: 700 },
                },
              }}
            >
              <ListItemIcon sx={{ minWidth: 36, color: 'text.secondary' }}>{item.icon}</ListItemIcon>
              <ListItemText
                primary={item.label}
                primaryTypographyProps={{ fontSize: '0.875rem', fontWeight: item.active ? 700 : 500 }}
              />
              {item.soon && (
                <Chip label="soon" size="small" sx={{ height: 18, fontSize: '0.6rem', fontWeight: 700, bgcolor: 'rgba(0,0,0,0.05)', color: 'text.disabled' }} />
              )}
            </ListItemButton>
          </Tooltip>
        ))}
      </List>

      <Divider sx={{ mx: 2 }} />

      {/* User */}
      <Box sx={{ p: 2 }}>
        <Box sx={{
          display: 'flex', alignItems: 'center', gap: 1.5,
          p: 1.5, borderRadius: '14px', bgcolor: 'rgba(0,0,0,0.03)',
          border: '1px solid rgba(0,0,0,0.04)',
        }}>
          <Avatar sx={{
            width: 36, height: 36,
            background: 'linear-gradient(135deg, #00C853, #00B8D4)',
            fontSize: '0.8rem', fontWeight: 800,
          }}>
            {initials}
          </Avatar>
          <Box sx={{ flex: 1, minWidth: 0 }}>
            <Typography variant="body2" noWrap sx={{ fontWeight: 700, color: 'text.primary', textTransform: 'uppercase', fontSize: '0.7rem', letterSpacing: '0.05em' }}>
              {username}
            </Typography>
            <Chip label="Premium" size="small" sx={{ height: 16, fontSize: '0.6rem', fontWeight: 700, bgcolor: 'rgba(0,200,83,0.1)', color: '#009624', border: '1px solid rgba(0,200,83,0.2)' }} />
          </Box>
        </Box>
      </Box>
    </Box>
  );
}

export default function Sidebar({ drawerWidth, mobileOpen, onMobileClose }) {
  const drawerSx = {
    width: drawerWidth, flexShrink: 0,
    '& .MuiDrawer-paper': {
      width: drawerWidth, boxSizing: 'border-box',
      border: 'none', borderRight: '1px solid rgba(0,0,0,0.06)',
      bgcolor: 'background.paper',
    },
  };

  return (
    <>
      {/* Mobile */}
      <Drawer variant="temporary" open={mobileOpen} onClose={onMobileClose}
        ModalProps={{ keepMounted: true }}
        sx={{ display: { xs: 'block', md: 'none' }, ...drawerSx }}>
        <SidebarContent drawerWidth={drawerWidth} />
      </Drawer>

      {/* Desktop */}
      <Drawer variant="permanent" sx={{ display: { xs: 'none', md: 'block' }, ...drawerSx }}>
        <SidebarContent drawerWidth={drawerWidth} />
      </Drawer>
    </>
  );
}