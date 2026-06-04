import { useState, useEffect } from 'react';
import {
  AppBar, Toolbar, Box, Typography, Avatar, IconButton,
  Button, Menu, MenuItem, Chip, Divider, Badge, Tooltip,
} from '@mui/material';
import {
  MenuOutlined, NotificationsOutlined, FileDownloadOutlined,
  LogoutOutlined, StorageOutlined,
} from '@mui/icons-material';
import { useAuth } from '../context/AuthContext';
import { useTransactions } from '../context/TransactionContext';

export default function TopBar({ drawerWidth, onMenuClick }) {
  const { username, logout } = useAuth();
  const { seedMockData, exportToCSV, exportToJSON, transactions, isOfflineDemo } = useTransactions();
  const [greeting, setGreeting] = useState('');
  const [exportAnchor, setExportAnchor] = useState(null);

  useEffect(() => {
    const h = new Date().getHours();
    if (h < 12) setGreeting('Good morning');
    else if (h < 18) setGreeting('Good afternoon');
    else setGreeting('Good evening');
  }, []);

  return (
    <AppBar
      position="sticky"
      elevation={0}
      sx={{
        ml: { md: `${drawerWidth}px` },
        width: { md: `calc(100% - ${drawerWidth}px)` },
        bgcolor: 'rgba(240,244,248,0.85)',
        backdropFilter: 'blur(16px)',
        borderBottom: '1px solid rgba(0,0,0,0.06)',
        color: 'text.primary',
      }}
    >
      <Toolbar sx={{ px: { xs: 2, sm: 3 }, minHeight: '68px !important', gap: 2 }}>
        {/* Mobile menu */}
        <IconButton onClick={onMenuClick} sx={{ display: { md: 'none' }, color: 'text.secondary' }}>
          <MenuOutlined />
        </IconButton>

        {/* Greeting */}
        <Box sx={{ flex: 1 }}>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
            <Typography variant="h6" sx={{ fontWeight: 800, letterSpacing: '-0.02em', color: 'text.primary', fontSize: { xs: '0.9rem', sm: '1.05rem' } }}>
              {greeting},{' '}
              <Box component="span" sx={{ color: '#00C853' }}>{username || 'User'}</Box>
            </Typography>
            {isOfflineDemo && (
              <Chip label="Demo" size="small" sx={{ bgcolor: 'warning.light', color: '#B45309', fontWeight: 700, fontSize: '0.65rem', height: 20 }} />
            )}
          </Box>
          <Typography variant="caption" sx={{ color: 'text.secondary', fontWeight: 500 }}>
            {new Date().toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' })}
          </Typography>
        </Box>

        {/* Actions */}
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
          {transactions.length === 0 && (
            <Tooltip title="Load sample data">
              <Button
                onClick={seedMockData}
                startIcon={<StorageOutlined fontSize="small" />}
                size="small"
                variant="outlined"
                sx={{
                  display: { xs: 'none', sm: 'flex' },
                  color: '#00C853', borderColor: 'rgba(0,200,83,0.3)',
                  fontWeight: 700, fontSize: '0.78rem',
                  '&:hover': { bgcolor: 'rgba(0,200,83,0.08)', borderColor: '#00C853' },
                }}
              >
                Load Demo
              </Button>
            </Tooltip>
          )}

          {/* Export */}
          <Tooltip title="Export data">
            <IconButton
              onClick={e => setExportAnchor(e.currentTarget)}
              sx={{ bgcolor: 'rgba(0,0,0,0.03)', border: '1px solid rgba(0,0,0,0.06)', borderRadius: '12px', p: 1 }}
            >
              <FileDownloadOutlined fontSize="small" sx={{ color: 'text.secondary' }} />
            </IconButton>
          </Tooltip>
          <Menu
            anchorEl={exportAnchor}
            open={Boolean(exportAnchor)}
            onClose={() => setExportAnchor(null)}
            PaperProps={{ sx: { borderRadius: '14px', boxShadow: '0 8px 32px rgba(0,0,0,0.12)', border: '1px solid rgba(0,0,0,0.06)', minWidth: 160 } }}
          >
            <MenuItem onClick={() => { exportToCSV(); setExportAnchor(null); }} sx={{ fontSize: '0.8rem', fontWeight: 600 }}>Export CSV</MenuItem>
            <MenuItem onClick={() => { exportToJSON(); setExportAnchor(null); }} sx={{ fontSize: '0.8rem', fontWeight: 600 }}>Export JSON</MenuItem>
          </Menu>

          {/* Notifications */}
          <Tooltip title="Notifications">
            <IconButton sx={{ bgcolor: 'rgba(0,0,0,0.03)', border: '1px solid rgba(0,0,0,0.06)', borderRadius: '12px', p: 1 }}>
              <Badge variant="dot" color="error">
                <NotificationsOutlined fontSize="small" sx={{ color: 'text.secondary' }} />
              </Badge>
            </IconButton>
          </Tooltip>

          <Divider orientation="vertical" flexItem sx={{ mx: 0.5 }} />

          {/* Avatar / Logout */}
          <Tooltip title="Logout">
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, cursor: 'pointer' }} onClick={logout}>
              <Avatar sx={{
                width: 36, height: 36,
                background: 'linear-gradient(135deg, #00C853, #00B8D4)',
                fontSize: '0.8rem', fontWeight: 800,
                boxShadow: '0 2px 8px rgba(0,200,83,0.3)',
              }}>
                {username?.slice(0, 2).toUpperCase() || 'U'}
              </Avatar>
              <Box sx={{ display: { xs: 'none', lg: 'flex' }, flexDirection: 'column' }}>
                <Typography variant="body2" sx={{ fontWeight: 700, lineHeight: 1.2, color: 'text.primary', fontSize: '0.78rem' }}>
                  {username}
                </Typography>
                <Typography variant="caption" sx={{ color: 'text.secondary', fontSize: '0.65rem' }}>Sign out</Typography>
              </Box>
              <LogoutOutlined fontSize="small" sx={{ color: 'text.secondary', display: { xs: 'none', lg: 'block' } }} />
            </Box>
          </Tooltip>
        </Box>
      </Toolbar>
    </AppBar>
  );
}