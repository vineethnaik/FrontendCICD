import axios from 'axios';

const client = axios.create({
  baseURL: process.env.REACT_APP_ADMIN_OTP_API || 'http://localhost:5000/api/admin/otp',
  timeout: 10000,
});

export const requestOtp = (email) =>
  client.post('/send-otp', { email });

export const verifyOtp = (email, otp) =>
  client.post('/verify-otp', { email, otp });

