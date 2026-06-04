import {
  Drawer, Box, List, ListItemButton, ListItemIcon, ListItemText,
  Typography, Divider, Avatar, Chip, Tooltip,
} from '@mui/material';
import {
  DashboardOutlined, ShowChartOutlined, AccountBalanceOutlined,
  ReceiptLongOutlined, SmartToyOutlined, SettingsOutlined, TrendingUp,
} from '@mui/icons-material';
import { useAuth } from '../context/AuthContext';

const NAV_ITEMS = [
  { label: 'Dashboard', icon: <DashboardOutlined />, active: true },
  { label: 'Analytics', icon: <ShowChartOutlined />, soon: true },
  { label: 'Ledger', icon: <ReceiptLongOutlined />, soon: true },
  { label: 'Advisor', icon: <SmartToyOutlined />, soon: true },
  { label: 'Settings', icon: <SettingsOutlined /> },
];

function SidebarContent({ drawerWidth }) {
  const { username, logout } = useAuth();
  const initials = username ? username.slice(0, 2).toUpperCase() : 'U';

  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', height: '100%', py: 0, color: '#D0D5DD' }}>
      <Box sx={{ px: 2.5, py: 3, display: 'flex', alignItems: 'center', gap: 1.5 }}>
        <Box sx={{
          width: 40, height: 40, borderRadius: '14px',
          background: 'linear-gradient(135deg, #465FFF, #9CB9FF)',
          display: 'grid', placeItems: 'center',
          boxShadow: '0 10px 24px rgba(70,95,255,0.28)',
        }}>
          <TrendingUp sx={{ color: 'white', fontSize: 20 }} />
        </Box>
        <Box>
          <Typography variant="body1" sx={{ fontWeight: 800, color: 'white', lineHeight: 1.1, letterSpacing: '-0.02em' }}>
            Finance Tracker
          </Typography>
          <Typography variant="caption" sx={{ color: '#98A2B3', fontWeight: 600, letterSpacing: '0.08em', textTransform: 'uppercase' }}>
            TailAdmin Theme
          </Typography>
        </Box>
      </Box>

      <Divider sx={{ mx: 2, borderColor: 'rgba(255,255,255,0.08)' }} />

      <List sx={{ px: 1, py: 1.5, flex: 1 }}>
        {NAV_ITEMS.map((item) => (
          <Tooltip key={item.label} title={item.soon ? 'Coming soon' : ''} placement="right">
            <ListItemButton
              selected={item.active}
              disabled={item.soon}
              sx={{
                mb: 0.5,
                opacity: item.soon ? 0.6 : 1,
                color: '#D0D5DD',
                border: '1px solid transparent',
                '&:hover': {
                  backgroundColor: 'rgba(255,255,255,0.05)',
                  color: 'white',
                },
                '&.Mui-selected': {
                  bgcolor: 'rgba(70,95,255,0.16)',
                  borderColor: 'rgba(70,95,255,0.26)',
                  color: '#9CB9FF',
                  '& .MuiListItemIcon-root': { color: '#9CB9FF' },
                  '& .MuiListItemText-primary': { color: '#9CB9FF', fontWeight: 700 },
                },
              }}
            >
              <ListItemIcon sx={{ minWidth: 36, color: '#98A2B3' }}>{item.icon}</ListItemIcon>
              <ListItemText
                primary={item.label}
                primaryTypographyProps={{ fontSize: '0.875rem', fontWeight: item.active ? 700 : 500 }}
              />
              {item.soon && (
                <Chip label="soon" size="small" sx={{ height: 18, fontSize: '0.6rem', fontWeight: 700, bgcolor: 'rgba(255,255,255,0.08)', color: '#98A2B3' }} />
              )}
            </ListItemButton>
          </Tooltip>
        ))}
      </List>

      <Divider sx={{ mx: 2, borderColor: 'rgba(255,255,255,0.08)' }} />

      <Box sx={{ p: 2 }}>
        <Box sx={{
          display: 'flex', alignItems: 'center', gap: 1.5,
          p: 1.5, borderRadius: '16px', bgcolor: 'rgba(255,255,255,0.04)',
          border: '1px solid rgba(255,255,255,0.08)',
        }}>
          <Avatar sx={{
            width: 36, height: 36,
            background: 'linear-gradient(135deg, #465FFF, #9CB9FF)',
            fontSize: '0.8rem', fontWeight: 800,
          }}>
            {initials}
          </Avatar>
          <Box sx={{ flex: 1, minWidth: 0 }}>
            <Typography variant="body2" noWrap sx={{ fontWeight: 700, color: 'white', textTransform: 'uppercase', fontSize: '0.7rem', letterSpacing: '0.05em' }}>
              {username}
            </Typography>
            <Chip label="Premium" size="small" sx={{ height: 16, fontSize: '0.6rem', fontWeight: 700, bgcolor: 'rgba(70,95,255,0.16)', color: '#9CB9FF', border: '1px solid rgba(70,95,255,0.25)' }} />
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
      border: 'none', borderRight: '1px solid rgba(255,255,255,0.08)',
      bgcolor: '#101828',
      color: '#D0D5DD',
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