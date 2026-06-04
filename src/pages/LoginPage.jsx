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
        position: 'relative',
        overflow: 'hidden',
        background: '#F9FAFB',
      }}
    >
      <Box sx={{ display: 'flex', width: '100%', minHeight: '100vh', flexDirection: { xs: 'column', lg: 'row' } }}>
        <Box sx={{
          display: { xs: 'none', lg: 'grid' },
          width: '50%',
          placeItems: 'center',
          background: 'linear-gradient(135deg, #101828 0%, #172033 55%, #0f1530 100%)',
          position: 'relative',
          overflow: 'hidden',
          p: 6,
        }}>
          <Box sx={{ position: 'absolute', inset: 0, backgroundImage: 'radial-gradient(rgba(156,185,255,0.12) 1px, transparent 1px)', backgroundSize: '36px 36px', opacity: 0.35 }} />
          <Box sx={{ position: 'relative', zIndex: 1, maxWidth: 420, textAlign: 'center', color: 'white' }}>
            <Box sx={{
              mx: 'auto', mb: 3, display: 'grid', placeItems: 'center', width: 68, height: 68,
              borderRadius: '20px', background: 'linear-gradient(135deg, #465FFF, #9CB9FF)',
              boxShadow: '0 16px 40px rgba(70,95,255,0.32)',
            }}>
              <TrendingUp sx={{ color: 'white', fontSize: 34 }} />
            </Box>
            <Typography variant="h4" sx={{ fontWeight: 800, letterSpacing: '-0.03em' }}>
              Finance Tracker
            </Typography>
            <Typography sx={{ mt: 1.5, color: 'rgba(255,255,255,0.65)', lineHeight: 1.7 }}>
              TailAdmin-inspired surfaces, brand blue emphasis, and a cleaner hierarchy for tracking income, expenses, and insight.
            </Typography>
          </Box>
        </Box>

        <Box sx={{
          width: { xs: '100%', lg: '50%' },
          display: 'grid',
          placeItems: 'center',
          p: { xs: 2, sm: 3, lg: 6 },
          background: 'linear-gradient(180deg, #F9FAFB 0%, #FFFFFF 100%)',
        }}>
          <Box sx={{ width: '100%', maxWidth: 460 }}>
            <Box sx={{ textAlign: 'center', mb: 4 }}>
              <Box sx={{
                display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
                width: 56, height: 56, borderRadius: '18px',
                background: 'linear-gradient(135deg, #465FFF, #9CB9FF)',
                boxShadow: '0 10px 30px rgba(70,95,255,0.3)',
                mb: 2,
              }}>
                <TrendingUp sx={{ color: 'white', fontSize: 28 }} />
              </Box>
              <Typography variant="h4" sx={{ fontWeight: 800, color: '#101828', letterSpacing: '-0.03em' }}>
                {isRegistering ? 'Create your account' : 'Welcome back'}
              </Typography>
              <Typography variant="body2" sx={{ color: '#667085', mt: 0.75, fontWeight: 500 }}>
                {isRegistering ? 'Start with a clean financial dashboard.' : 'Sign in to your finance workspace.'}
              </Typography>
            </Box>

            <Card sx={{
              background: '#FFFFFF',
              border: '1px solid rgba(228,231,236,0.95)',
              borderRadius: '24px',
              boxShadow: '0 20px 60px rgba(16,24,40,0.08)',
              overflow: 'hidden',
            }}>
              <Box sx={{ height: 4, background: 'linear-gradient(90deg, #465FFF, #9CB9FF)' }} />
              <CardContent sx={{ p: { xs: 3, sm: 4 } }}>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 3 }}>
                  <AutoAwesome sx={{ fontSize: 16, color: 'primary.main' }} />
                  <Typography variant="body2" sx={{ color: 'text.secondary', fontWeight: 600 }}>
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
                          <AccountCircleOutlined sx={{ color: 'text.secondary', fontSize: 20 }} />
                        </InputAdornment>
                      ),
                    }}
                    sx={{
                      '& .MuiOutlinedInput-root': {
                        background: '#FFFFFF',
                        '& fieldset': { borderColor: 'rgba(208,213,221,1)' },
                        '&:hover fieldset': { borderColor: 'primary.main' },
                        '&.Mui-focused fieldset': { borderColor: 'primary.main' },
                        input: { color: '#101828' },
                      },
                      '& .MuiInputLabel-root': { color: 'text.secondary' },
                      '& .MuiInputLabel-root.Mui-focused': { color: 'primary.main' },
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
                          <LockOutlined sx={{ color: 'text.secondary', fontSize: 20 }} />
                        </InputAdornment>
                      ),
                      endAdornment: (
                        <InputAdornment position="end">
                          <IconButton onClick={() => setShowPassword(p => !p)} edge="end" sx={{ color: 'text.secondary' }}>
                            {showPassword ? <VisibilityOff fontSize="small" /> : <Visibility fontSize="small" />}
                          </IconButton>
                        </InputAdornment>
                      ),
                    }}
                    sx={{
                      '& .MuiOutlinedInput-root': {
                        background: '#FFFFFF',
                        '& fieldset': { borderColor: 'rgba(208,213,221,1)' },
                        '&:hover fieldset': { borderColor: 'primary.main' },
                        '&.Mui-focused fieldset': { borderColor: 'primary.main' },
                        input: { color: '#101828' },
                      },
                      '& .MuiInputLabel-root': { color: 'text.secondary' },
                      '& .MuiInputLabel-root.Mui-focused': { color: 'primary.main' },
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
                      background: 'linear-gradient(135deg, #465FFF, #9CB9FF)',
                      color: 'white',
                      fontWeight: 700,
                      py: 1.5,
                      borderRadius: '14px',
                      fontSize: '0.9375rem',
                      boxShadow: '0 8px 24px rgba(70,95,255,0.25)',
                      '&:hover': {
                        background: 'linear-gradient(135deg, #3641F5, #7592FF)',
                        boxShadow: '0 10px 30px rgba(70,95,255,0.32)',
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

                <Divider sx={{ my: 3, borderColor: 'rgba(228,231,236,0.95)' }}>
                  <Chip
                    label={isRegistering ? 'Have an account?' : 'New here?'}
                    size="small"
                    sx={{ bgcolor: '#F9FAFB', color: 'text.secondary', fontSize: '0.7rem', border: '1px solid rgba(228,231,236,0.95)' }}
                  />
                </Divider>

                <Box sx={{ textAlign: 'center' }}>
                  <Link
                    component="button"
                    type="button"
                    onClick={() => setIsRegistering(r => !r)}
                    sx={{ color: 'primary.main', fontWeight: 700, fontSize: '0.875rem', textDecoration: 'none', '&:hover': { color: 'primary.dark' } }}
                  >
                    {isRegistering ? 'Sign in instead →' : 'Create a free account →'}
                  </Link>
                </Box>
              </CardContent>
            </Card>
          </Box>
        </Box>
      </Box>
    </Box>
  );
}