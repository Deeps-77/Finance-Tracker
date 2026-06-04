import { useState, useEffect } from 'react';
import {
  AppBar, Toolbar, Box, Typography, Avatar, IconButton,
  Button, Menu, MenuItem, Chip, Divider, Badge, Tooltip,
  TextField, InputAdornment,
} from '@mui/material';
import {
  MenuOutlined, NotificationsOutlined, FileDownloadOutlined,
  LogoutOutlined, StorageOutlined, SearchOutlined,
} from '@mui/icons-material';
import { useAuth } from '../context/AuthContext';
import { useTransactions } from '../context/TransactionContext';

export default function TopBar({ drawerWidth, onMenuClick }) {
  const { username, logout } = useAuth();
  const { seedMockData, exportToCSV, exportToJSON, transactions, isOfflineDemo, searchQuery, setSearchQuery } = useTransactions();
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
        bgcolor: 'rgba(255,255,255,0.88)',
        backdropFilter: 'blur(18px)',
        borderBottom: '1px solid rgba(228,231,236,0.95)',
        color: 'text.primary',
      }}
    >
      <Toolbar sx={{ px: { xs: 2, sm: 3 }, minHeight: '72px !important', gap: 2 }}>
        <IconButton onClick={onMenuClick} sx={{ display: { md: 'none' }, color: 'text.secondary' }}>
          <MenuOutlined />
        </IconButton>

        <Box sx={{ flex: 1, display: 'flex', alignItems: 'center', gap: 2, minWidth: 0 }}>
          <Box sx={{ minWidth: 0 }}>
            <Typography variant="h6" sx={{ fontWeight: 800, letterSpacing: '-0.03em', color: 'text.primary', fontSize: { xs: '1rem', sm: '1.1rem' } }}>
              {greeting},{' '}
              <Box component="span" sx={{ color: 'primary.main' }}>{username || 'User'}</Box>
            </Typography>
            <Typography variant="caption" sx={{ color: 'text.secondary', fontWeight: 500 }}>
              {new Date().toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' })}
            </Typography>
          </Box>

          <TextField
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search transactions..."
            size="small"
            fullWidth
            sx={{
              display: { xs: 'none', md: 'flex' },
              maxWidth: 430,
              ml: 2,
              '& .MuiOutlinedInput-root': {
                borderRadius: '14px',
                backgroundColor: '#FFFFFF',
                '& fieldset': { borderColor: 'rgba(208,213,221,1)' },
                '&:hover fieldset': { borderColor: 'primary.main' },
                '&.Mui-focused fieldset': { borderColor: 'primary.main', borderWidth: 2 },
              },
            }}
            InputProps={{
              startAdornment: (
                <InputAdornment position="start">
                  <SearchOutlined fontSize="small" sx={{ color: 'text.secondary' }} />
                </InputAdornment>
              ),
            }}
          />

          {isOfflineDemo && (
            <Chip label="Demo" size="small" sx={{ bgcolor: 'warning.light', color: '#B54708', fontWeight: 700, fontSize: '0.65rem', height: 20 }} />
          )}
        </Box>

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
                  color: 'primary.main', borderColor: 'rgba(70,95,255,0.28)',
                  fontWeight: 700, fontSize: '0.78rem',
                  '&:hover': { bgcolor: 'rgba(70,95,255,0.06)', borderColor: 'primary.main' },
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
              sx={{ bgcolor: '#FFFFFF', border: '1px solid rgba(208,213,221,1)', borderRadius: '12px', p: 1 }}
            >
              <FileDownloadOutlined fontSize="small" sx={{ color: 'text.secondary' }} />
            </IconButton>
          </Tooltip>
          <Menu
            anchorEl={exportAnchor}
            open={Boolean(exportAnchor)}
            onClose={() => setExportAnchor(null)}
            PaperProps={{ sx: { borderRadius: '14px', boxShadow: '0 8px 32px rgba(16,24,40,0.12)', border: '1px solid rgba(228,231,236,0.95)', minWidth: 160 } }}
          >
            <MenuItem onClick={() => { exportToCSV(); setExportAnchor(null); }} sx={{ fontSize: '0.8rem', fontWeight: 600 }}>Export CSV</MenuItem>
            <MenuItem onClick={() => { exportToJSON(); setExportAnchor(null); }} sx={{ fontSize: '0.8rem', fontWeight: 600 }}>Export JSON</MenuItem>
          </Menu>

          <Tooltip title="Notifications">
            <IconButton sx={{ bgcolor: '#FFFFFF', border: '1px solid rgba(208,213,221,1)', borderRadius: '12px', p: 1 }}>
              <Badge variant="dot" color="error">
                <NotificationsOutlined fontSize="small" sx={{ color: 'text.secondary' }} />
              </Badge>
            </IconButton>
          </Tooltip>

          <Divider orientation="vertical" flexItem sx={{ mx: 0.5 }} />

          <Tooltip title="Logout">
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, cursor: 'pointer' }} onClick={logout}>
              <Avatar sx={{
                width: 36, height: 36,
                background: 'linear-gradient(135deg, #465FFF, #9CB9FF)',
                fontSize: '0.8rem', fontWeight: 800,
                boxShadow: '0 2px 8px rgba(70,95,255,0.24)',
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