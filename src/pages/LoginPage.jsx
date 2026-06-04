import { useState } from 'react';
import {
  Box, Card, CardContent, TextField, Button, Typography,
  Alert, Link, InputAdornment, IconButton, CircularProgress,
  Divider, Chip,
} from '@mui/material';
import {
  AccountCircleOutlined, LockOutlined, Visibility, VisibilityOff,
  TrendingUp, AutoAwesome,
} from '@mui/icons-material';
import { useAuth } from '../context/AuthContext';

export default function LoginPage() {
  const {
    username, setUsername, password, setPassword,
    isRegistering, setIsRegistering,
    handleLogin, handleRegister,
    authError, successMessage,
  } = useAuth();

  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);

  const onSubmit = async (e) => {
    setLoading(true);
    await (isRegistering ? handleRegister(e) : handleLogin(e));
    setLoading(false);
  };

  return (
    <Box
      sx={{
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        background: 'linear-gradient(135deg, #0a1628 0%, #0d2137 40%, #0a2818 100%)',
        position: 'relative',
        overflow: 'hidden',
        p: 2,
      }}
    >
      {/* Decorative background orbs */}
      {[
        { size: 500, top: '-15%', right: '-10%', color: 'rgba(0,200,83,0.06)' },
        { size: 400, bottom: '-10%', left: '-8%',  color: 'rgba(0,184,212,0.05)' },
        { size: 250, top: '40%', left: '35%',      color: 'rgba(0,200,83,0.04)' },
      ].map((orb, i) => (
        <Box
          key={i}
          sx={{
            position: 'absolute',
            width: orb.size, height: orb.size,
            borderRadius: '50%',
            background: `radial-gradient(circle, ${orb.color} 0%, transparent 70%)`,
            top: orb.top, bottom: orb.bottom,
            left: orb.left, right: orb.right,
            pointerEvents: 'none',
            animation: `pulse ${3 + i}s ease-in-out infinite alternate`,
            '@keyframes pulse': {
              from: { transform: 'scale(1)', opacity: 0.7 },
              to: { transform: 'scale(1.15)', opacity: 1 },
            },
          }}
        />
      ))}

      {/* Subtle grid overlay */}
      <Box sx={{
        position: 'absolute', inset: 0, pointerEvents: 'none',
        backgroundImage: 'linear-gradient(rgba(0,200,83,0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(0,200,83,0.03) 1px, transparent 1px)',
        backgroundSize: '40px 40px',
      }} />

      <Box sx={{ width: '100%', maxWidth: 440, position: 'relative', zIndex: 1 }}>
        {/* Logo */}
        <Box sx={{ textAlign: 'center', mb: 4 }}>
          <Box sx={{
            display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
            width: 64, height: 64, borderRadius: '20px',
            background: 'linear-gradient(135deg, #00C853, #00BFA5)',
            boxShadow: '0 8px 32px rgba(0,200,83,0.4)',
            mb: 2.5,
          }}>
            <TrendingUp sx={{ color: 'white', fontSize: 32 }} />
          </Box>
          <Typography variant="h4" sx={{
            color: 'white', fontWeight: 800, letterSpacing: '-0.02em',
            background: 'linear-gradient(135deg, #ffffff 0%, rgba(255,255,255,0.7) 100%)',
            WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent',
          }}>
            Finance Tracker
          </Typography>
          <Typography variant="body2" sx={{ color: 'rgba(255,255,255,0.45)', mt: 0.75, fontWeight: 500 }}>
            Manage, analyze, and optimize your wealth
          </Typography>
        </Box>

        {/* Auth card */}
        <Card sx={{
          background: 'rgba(255,255,255,0.04)',
          backdropFilter: 'blur(24px)',
          border: '1px solid rgba(255,255,255,0.1)',
          borderRadius: '24px',
          boxShadow: '0 24px 80px rgba(0,0,0,0.4)',
          overflow: 'visible',
        }}>
          {/* Top accent line */}
          <Box sx={{
            height: 3, borderRadius: '24px 24px 0 0',
            background: 'linear-gradient(90deg, #00C853, #00B8D4)',
          }} />

          <CardContent sx={{ p: 4 }}>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 3 }}>
              <AutoAwesome sx={{ fontSize: 16, color: '#00C853' }} />
              <Typography variant="body2" sx={{ color: 'rgba(255,255,255,0.6)', fontWeight: 600 }}>
                {isRegistering ? 'Create your free account' : 'Welcome back'}
              </Typography>
            </Box>

            <Box component="form" onSubmit={onSubmit} sx={{ display: 'flex', flexDirection: 'column', gap: 2.5 }}>
              <TextField
                label="Username"
                value={username}
                onChange={e => setUsername(e.target.value)}
                required
                fullWidth
                autoComplete="username"
                InputProps={{
                  startAdornment: (
                    <InputAdornment position="start">
                      <AccountCircleOutlined sx={{ color: 'rgba(255,255,255,0.3)', fontSize: 20 }} />
                    </InputAdornment>
                  ),
                }}
                sx={{
                  '& .MuiOutlinedInput-root': {
                    background: 'rgba(255,255,255,0.05)',
                    '& fieldset': { borderColor: 'rgba(255,255,255,0.12)' },
                    '&:hover fieldset': { borderColor: 'rgba(0,200,83,0.5)' },
                    '&.Mui-focused fieldset': { borderColor: '#00C853' },
                    input: { color: 'white', '&::placeholder': { color: 'rgba(255,255,255,0.3)' } },
                  },
                  '& .MuiInputLabel-root': { color: 'rgba(255,255,255,0.4)' },
                  '& .MuiInputLabel-root.Mui-focused': { color: '#00C853' },
                }}
              />

              <TextField
                label="Password"
                type={showPassword ? 'text' : 'password'}
                value={password}
                onChange={e => setPassword(e.target.value)}
                required
                fullWidth
                autoComplete={isRegistering ? 'new-password' : 'current-password'}
                InputProps={{
                  startAdornment: (
                    <InputAdornment position="start">
                      <LockOutlined sx={{ color: 'rgba(255,255,255,0.3)', fontSize: 20 }} />
                    </InputAdornment>
                  ),
                  endAdornment: (
                    <InputAdornment position="end">
                      <IconButton onClick={() => setShowPassword(p => !p)} edge="end" sx={{ color: 'rgba(255,255,255,0.3)' }}>
                        {showPassword ? <VisibilityOff fontSize="small" /> : <Visibility fontSize="small" />}
                      </IconButton>
                    </InputAdornment>
                  ),
                }}
                sx={{
                  '& .MuiOutlinedInput-root': {
                    background: 'rgba(255,255,255,0.05)',
                    '& fieldset': { borderColor: 'rgba(255,255,255,0.12)' },
                    '&:hover fieldset': { borderColor: 'rgba(0,200,83,0.5)' },
                    '&.Mui-focused fieldset': { borderColor: '#00C853' },
                    input: { color: 'white' },
                  },
                  '& .MuiInputLabel-root': { color: 'rgba(255,255,255,0.4)' },
                  '& .MuiInputLabel-root.Mui-focused': { color: '#00C853' },
                }}
              />

              <Button
                type="submit"
                variant="contained"
                size="large"
                fullWidth
                disabled={loading}
                sx={{
                  mt: 0.5,
                  background: 'linear-gradient(135deg, #00C853, #00BFA5)',
                  color: 'white',
                  fontWeight: 700,
                  py: 1.5,
                  borderRadius: '14px',
                  fontSize: '0.9375rem',
                  boxShadow: '0 4px 20px rgba(0,200,83,0.35)',
                  '&:hover': {
                    background: 'linear-gradient(135deg, #00E676, #00C8A0)',
                    boxShadow: '0 8px 28px rgba(0,200,83,0.45)',
                    transform: 'translateY(-1px)',
                  },
                  transition: 'all 0.2s ease',
                }}
              >
                {loading ? (
                  <CircularProgress size={20} sx={{ color: 'white' }} />
                ) : (
                  isRegistering ? 'Create Account' : 'Sign In'
                )}
              </Button>
            </Box>

            {authError && (
              <Alert severity="error" sx={{ mt: 2.5, borderRadius: '12px', fontSize: '0.8rem' }}>
                {authError}
              </Alert>
            )}
            {successMessage && (
              <Alert severity="success" sx={{ mt: 2.5, borderRadius: '12px', fontSize: '0.8rem' }}>
                {successMessage}
              </Alert>
            )}

            <Divider sx={{ my: 3, borderColor: 'rgba(255,255,255,0.08)' }}>
              <Chip
                label={isRegistering ? 'Have an account?' : 'New here?'}
                size="small"
                sx={{ bgcolor: 'rgba(255,255,255,0.06)', color: 'rgba(255,255,255,0.4)', fontSize: '0.7rem', border: '1px solid rgba(255,255,255,0.08)' }}
              />
            </Divider>

            <Box sx={{ textAlign: 'center' }}>
              <Link
                component="button"
                type="button"
                onClick={() => setIsRegistering(r => !r)}
                sx={{ color: '#00C853', fontWeight: 700, fontSize: '0.875rem', textDecoration: 'none', '&:hover': { color: '#5EFC82' } }}
              >
                {isRegistering ? 'Sign in instead →' : 'Create a free account →'}
              </Link>
            </Box>
          </CardContent>
        </Card>
      </Box>
    </Box>
  );
}