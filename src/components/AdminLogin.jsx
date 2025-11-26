import React, { useState } from 'react';
import {
  Box,
  Container,
  Typography,
  TextField,
  Button,
  Paper,
  Alert,
} from '@mui/material';
import { AdminPanelSettings } from '@mui/icons-material';
import { useNavigate } from 'react-router-dom';
import { styled } from '@mui/material/styles';
import { requestOtp, verifyOtp } from '../api/adminOtpClient';

const ADMIN_EMAIL = 'pandu31417@gmail.com';

const StyledPaper = styled(Paper)(({ theme }) => ({
  padding: theme.spacing(4),
  borderRadius: 20,
  background: 'linear-gradient(135deg, #ffffff 0%, #f8faf9 100%)',
  boxShadow: '0 8px 32px rgba(46, 125, 50, 0.15)',
  maxWidth: 450,
  margin: '0 auto',
}));

const AdminLogin = () => {
  const navigate = useNavigate();
  const [email, setEmail] = useState(ADMIN_EMAIL);
  const [otp, setOtp] = useState('');
  const [otpSent, setOtpSent] = useState(false);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState({ type: null, text: '' });

  const handleSendOtp = async () => {
    setMessage({ type: null, text: '' });
    if (email.trim().toLowerCase() !== ADMIN_EMAIL) {
      setMessage({ type: 'error', text: 'Only the authorized email is allowed.' });
      return;
    }
    try {
      setLoading(true);
      await requestOtp(email.trim());
      setOtpSent(true);
      setMessage({ type: 'success', text: 'OTP sent. Check your Gmail inbox.' });
    } catch (err) {
      setMessage({ type: 'error', text: err.response?.data?.message || 'Failed to send OTP.' });
    } finally {
      setLoading(false);
    }
  };

  const handleVerifyOtp = async (e) => {
    e.preventDefault();
    setMessage({ type: null, text: '' });
    try {
      setLoading(true);
      const { data } = await verifyOtp(email.trim(), otp.trim());
      localStorage.setItem('adminToken', data.token);
      localStorage.setItem('role', 'ADMIN');
      localStorage.setItem('email', email.trim());
      setMessage({ type: 'success', text: 'Verified! Redirecting...' });
      navigate('/admin-dashboard', { replace: true });
    } catch (err) {
      setMessage({ type: 'error', text: err.response?.data?.message || 'Invalid OTP.' });
    } finally {
      setLoading(false);
    }
  };

  const handleResend = () => {
    setOtp('');
    handleSendOtp();
  };

  return (
    <Box 
      sx={{ 
        minHeight: '100vh', 
        bgcolor: '#f8faf9',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        background: 'linear-gradient(135deg, #e8f5e9 0%, #f8faf9 100%)',
        fontFamily: "'Poppins', sans-serif"
      }}
    >
      <Container maxWidth="sm">
        <StyledPaper elevation={3}>
          <Box sx={{ textAlign: 'center', mb: 4 }}>
            <AdminPanelSettings 
              sx={{ 
                fontSize: 60, 
                color: '#2E7D32', 
                mb: 2,
                filter: 'drop-shadow(0 4px 8px rgba(46, 125, 50, 0.2))'
              }} 
            />
            <Typography 
              variant="h4" 
              fontWeight={700} 
              sx={{ 
                color: '#1B5E20',
                fontFamily: "'Poppins', sans-serif",
                mb: 1
              }}
            >
              Admin Portal
            </Typography>
            <Typography 
              variant="body2" 
              sx={{ 
                color: '#666',
                fontFamily: "'Inter', sans-serif"
              }}
            >
              Creator Access Only
            </Typography>
          </Box>

          {message.text && (
            <Alert severity={message.type || 'info'} sx={{ mb: 3, fontFamily: "'Inter', sans-serif" }}>
              {message.text}
            </Alert>
          )}

          <Box component="form" onSubmit={handleVerifyOtp}>
            <TextField
              margin="normal"
              required
              fullWidth
              id="admin-email"
              label="Admin Email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              disabled={otpSent}
              sx={{
                mb: 2,
                '& .MuiOutlinedInput-root': {
                  borderRadius: 2,
                  fontFamily: "'Inter', sans-serif",
                }
              }}
            />
            {!otpSent && (
              <Button
                fullWidth
                variant="contained"
                disabled={loading}
                onClick={handleSendOtp}
                sx={{
                  mb: 3,
                  py: 1.2,
                  borderRadius: 2,
                  fontFamily: "'Poppins', sans-serif",
                  fontWeight: 600,
                  background: 'linear-gradient(135deg, #2E7D32 0%, #4CAF50 100%)',
                  boxShadow: '0 4px 12px rgba(46, 125, 50, 0.3)',
                  '&:hover': {
                    background: 'linear-gradient(135deg, #1B5E20 0%, #2E7D32 100%)',
                    boxShadow: '0 6px 20px rgba(46, 125, 50, 0.4)',
                  },
                }}
              >
                {loading ? 'Sending OTP...' : 'Send OTP'}
              </Button>
            )}

            {otpSent && (
              <>
                <TextField
                  margin="normal"
                  required
                  fullWidth
                  id="admin-otp"
                  label="Enter 6-digit OTP"
                  value={otp}
                  onChange={(e) => setOtp(e.target.value.replace(/\D/g, '').slice(0, 6))}
                  sx={{
                    mb: 2,
                    '& .MuiOutlinedInput-root': {
                      borderRadius: 2,
                      fontFamily: "'Inter', sans-serif",
                    }
                  }}
                />
                <Button
                  type="submit"
                  fullWidth
                  variant="contained"
                  disabled={loading || otp.length !== 6}
                  sx={{
                    py: 1.2,
                    borderRadius: 2,
                    fontFamily: "'Poppins', sans-serif",
                    fontWeight: 600,
                    background: 'linear-gradient(135deg, #2E7D32 0%, #4CAF50 100%)',
                    boxShadow: '0 4px 12px rgba(46, 125, 50, 0.3)',
                    '&:hover': {
                      background: 'linear-gradient(135deg, #1B5E20 0%, #2E7D32 100%)',
                      boxShadow: '0 6px 20px rgba(46, 125, 50, 0.4)',
                    },
                  }}
                >
                  {loading ? 'Verifying...' : 'Verify & Login'}
                </Button>
                <Button
                  fullWidth
                  variant="text"
                  onClick={handleResend}
                  disabled={loading}
                  sx={{
                    mt: 1.5,
                    fontFamily: "'Inter', sans-serif",
                    fontWeight: 600,
                    color: '#2E7D32',
                  }}
                >
                  Resend OTP
                </Button>
              </>
            )}
          </Box>
        </StyledPaper>
      </Container>
    </Box>
  );
};

export default AdminLogin;

