import * as React from 'react';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Checkbox from '@mui/material/Checkbox';
import CssBaseline from '@mui/material/CssBaseline';
import FormControlLabel from '@mui/material/FormControlLabel';
import Divider from '@mui/material/Divider';
import FormLabel from '@mui/material/FormLabel';
import FormControl from '@mui/material/FormControl';
import Link from '@mui/material/Link';
import TextField from '@mui/material/TextField';
import Typography from '@mui/material/Typography';
import Stack from '@mui/material/Stack';
import MuiCard from '@mui/material/Card';
import { styled } from '@mui/material/styles';
import { ThemeProvider, createTheme } from '@mui/material/styles';
import { useNavigate } from 'react-router-dom';
import Swal from 'sweetalert2';
import api from '../Api';
// import ForgotPassword from './components/ForgotPassword';
// import ColorModeSelect from '../shared-theme/ColorModeSelect';
// import { GoogleIcon, FacebookIcon, SitemarkIcon } from './components/CustomIcons';

// Create a basic theme
const theme = createTheme({
  palette: {
    primary: {
      main: '#1976d2',
    },
    background: {
      default: '#f5f5f5',
    },
  },
  typography: {
    fontFamily: '"Roboto", "Helvetica", "Arial", sans-serif',
  },
  components: {
    MuiButton: {
      styleOverrides: {
        root: {
          textTransform: 'none',
        },
      },
    },
  },
});

const Card = styled(MuiCard)(({ theme }) => ({
  display: 'flex',
  flexDirection: 'column',
  alignSelf: 'center',
  width: '100%',
  padding: theme.spacing(4),
  gap: theme.spacing(2),
  margin: 'auto',
  [theme.breakpoints.up('sm')]: {
    maxWidth: '450px',
  },
  boxShadow:
    'hsla(220, 30%, 5%, 0.05) 0px 5px 15px 0px, hsla(220, 25%, 10%, 0.05) 0px 15px 35px -5px',
  ...theme.applyStyles('dark', {
    boxShadow:
      'hsla(220, 30%, 5%, 0.5) 0px 5px 15px 0px, hsla(220, 25%, 10%, 0.08) 0px 15px 35px -5px',
  }),
}));

const SignupContainer = styled(Stack)(({ theme }) => ({
  // Use a viewport-based min height and allow scrolling so content isn't clipped
  minHeight: '100vh',
  position: 'relative',
  overflow: 'auto',
  padding: theme.spacing(2),
  [theme.breakpoints.up('sm')]: {
    padding: theme.spacing(4),
  },
  '&::before': {
    content: '""',
    display: 'block',
    position: 'absolute',
    zIndex: -1,
    inset: 0,
    backgroundImage:
      'radial-gradient(ellipse at 50% 50%, hsl(210, 100%, 97%), hsl(0, 0%, 100%))',
    backgroundRepeat: 'no-repeat',
    ...theme.applyStyles('dark', {
      backgroundImage:
        'radial-gradient(at 50% 50%, hsla(210, 100%, 16%, 0.5), hsl(220, 30%, 5%))',
    }),
  },
}));

export default function Signup(props) {
  const [emailError, setEmailError] = React.useState(false);
  const [emailErrorMessage, setEmailErrorMessage] = React.useState('');
  const [passwordError, setPasswordError] = React.useState(false);
  const [passwordErrorMessage, setPasswordErrorMessage] = React.useState('');
  const [open, setOpen] = React.useState(false);
  const [firstnameError, setFirstnameError] = React.useState(false);
  const [firstnameErrorMessage, setFirstnameErrorMessage] = React.useState('');
  const [lastnameError, setLastnameError] = React.useState(false);
  const [lastnameErrorMessage, setLastnameErrorMessage] = React.useState('');
  const [userTypeError, setUserTypeError] = React.useState(false);
  const [userTypeErrorMessage, setUserTypeErrorMessage] = React.useState('');
  const navigate = useNavigate();
  const [userType, setUserType] = React.useState('');
  const [firstName,setFirstName]=React.useState('');
  const [password,setPassword]=React.useState('');
  const[email,setEmail]=React.useState('');
  const[lastName,setLastName]=React.useState('')
  const [companyName, setCompanyName] = React.useState('');
const [companyNameError, setCompanyNameError] = React.useState(false);
const [companyNameErrorMessage, setCompanyNameErrorMessage] = React.useState('');


  const handleClickOpen = () => {
    setOpen(true);
  };

  const handleClose = () => {
    setOpen(false);
  };

  // Check if email already exists
  // const checkEmailExists = async (email) => {
  //   try {
  //     const response = await api.get(`/check-email?email=${encodeURIComponent(email)}`);
  //     return response.data.exists;
  //   } catch (error) {
  //     console.error('Error checking email:', error);
  //     return false; // Assume email doesn't exist if check fails
  //   }
  // };

const validateInputs = async () => {
  let isValid = true;

  // Validate user type
  if (!userType) {
    setUserTypeError(true);
    setUserTypeErrorMessage('Please select your user type.');
    isValid = false;
  } else {
    setUserTypeError(false);
    setUserTypeErrorMessage('');
  }

  if (!email || !/\S+@\S+\.\S+/.test(email)) {
    setEmailError(true);
    setEmailErrorMessage('Please enter a valid email address.');
    isValid = false;
  } else {
    setEmailError(false);
    setEmailErrorMessage('');
  }

  if (!password || password.length < 6) {
    setPasswordError(true);
    setPasswordErrorMessage('Password must be at least 6 characters long.');
    isValid = false;
  } else {
    setPasswordError(false);
    setPasswordErrorMessage('');
  }

  if (!firstName || firstName.length < 3) {
    setFirstnameError(true);
    setFirstnameErrorMessage('First name must be at least 3 characters long.');
    isValid = false;
  } else {
    setFirstnameError(false);
    setFirstnameErrorMessage('');
  }

  if (!lastName || lastName.length < 3) {
    setLastnameError(true);
    setLastnameErrorMessage('Last name must be at least 3 characters long.');
    isValid = false;
  } else {
    setLastnameError(false);
    setLastnameErrorMessage('');
  }

  // ✅ New validation for HR only
  if (userType === 'hr' && (!companyName || companyName.length < 2)) {
    setCompanyNameError(true);
    setCompanyNameErrorMessage('Please enter a valid company name.');
    isValid = false;
  } else {
    setCompanyNameError(false);
    setCompanyNameErrorMessage('');
  }

  return isValid;
};



  const handleSubmit = async(event) => {
   event.preventDefault();
   const isValid = await validateInputs();
   if(!isValid) return;

   try {
    const res = await api.post('/register', {
      email,
      password,
      firstName,
      lastName,
      userType,
       companyName: userType === 'hr' ? companyName : null, // ✅ added
    });

    console.log('User registered:', res.data);
    
    // Show success alert
    Swal.fire({
      title: 'Account created successfully!',
      text: 'You can now login with your credentials.',
      icon: 'success',
      confirmButtonText: 'Login'
    }).then((result) => {
      if (result.isConfirmed) {
        navigate('/login');
      }
    });
  } catch (error) {
    console.error('Registration error:', error);
    
    // Handle different types of errors from the backend
    let errorMessage = 'Registration failed. Please try again.';
    
    // Check for specific message from the backend first
    if (error.response?.data?.messages?.email) {
      errorMessage = error.response.data.messages.email;
      setEmailError(true);
      setEmailErrorMessage(errorMessage);
    } else if (error.response?.data?.message) {
      errorMessage = error.response.data.message;
    } else if (error.response?.status === 409) {
      // Common status code for duplicate email
      errorMessage = 'This email address is already registered.';
      setEmailError(true);
      setEmailErrorMessage('This email address is already registered.');
    }
    
    // Show error alert
    Swal.fire({
      title: 'Registration failed',
      text: errorMessage,
      icon: 'error',
      confirmButtonText: 'Try again'
    });
  }
};

return (
    <ThemeProvider theme={theme}>
      <CssBaseline enableColorScheme />
      <SignupContainer direction="column" justifyContent="space-between">
        <Card variant="outlined">
          {/* <SitemarkIcon /> */}
          <Typography
            component="h1"
            variant="h4"
            align="center"
            sx={{ width: '100%', fontSize: 'clamp(2rem, 10vw, 2.15rem)' }}
          >
            
                    Sign up
                </Typography>
                <Box sx={{ display: 'flex', gap: 2 }}>
  <Button
    variant={userType === 'student' ? 'contained' : 'outlined'}
    onClick={() => {
      setUserType('student');
      setUserTypeError(false);
      setUserTypeErrorMessage('');
    }}
  >
    I'm a Student
  </Button>
  <Button
    variant={userType === 'hr' ? 'contained' : 'outlined'}
    onClick={() => {
      setUserType('hr');
      setUserTypeError(false);
      setUserTypeErrorMessage('');
    }}
  >
    I'm an HR
  </Button>
</Box>
{userTypeError && (
  <Typography variant="body2" color="error" sx={{ mt: 1 }}>
    {userTypeErrorMessage}
  </Typography>
)}

          <Box
            component="form"
            onSubmit={handleSubmit}
            noValidate
            sx={{
              display: 'flex',
              flexDirection: 'column',
              width: '100%',
              gap: 2,
            }}
          >
            <FormControl>
              <FormLabel htmlFor="email">First Name</FormLabel>
              <TextField
                value={firstName}
                onChange={(e)=>setFirstName(e.target.value)}

                error={firstnameError}
                helperText={firstnameErrorMessage}
                id="firstname"
                type="text"
                name="firstname"
                placeholder="Enter your first name"
                autoComplete="firstname"
                autoFocus
                required
                fullWidth
                variant="outlined"    
                color={firstnameError ? 'error' : 'primary'}
              />
               </FormControl>
               <FormControl>
              <FormLabel htmlFor="email">Last Name</FormLabel>
              <TextField
              value={lastName}
              onChange={(e)=>setLastName(e.target.value)}
                error={lastnameError}
                helperText={lastnameErrorMessage}
                id="lastname"
                type="text"
                name="lastname"
                placeholder="Enter your last name"
                autoComplete="lastname"
                autoFocus
                required
                fullWidth
                variant="outlined"
                color={lastnameError ? 'error' : 'primary'}
              />
               </FormControl>
            <FormControl>
              <FormLabel htmlFor="email">Email</FormLabel>
              <TextField
              value={email}
              onChange={(e)=>setEmail(e.target.value)}
                error={emailError}
                helperText={emailErrorMessage}
                id="email"
                type="email"
                name="email"
                placeholder="your@email.com"
                autoComplete="email"
                autoFocus
                required
                fullWidth
                variant="outlined"
                color={emailError ? 'error' : 'primary'}
              />
              {userType === 'hr' && (
  <FormControl>
    <FormLabel htmlFor="companyName">Company Name</FormLabel>
    <TextField
      value={companyName}
      onChange={(e) => setCompanyName(e.target.value)}
      error={companyNameError}
      helperText={companyNameErrorMessage}
      id="companyName"
      type="text"
      name="companyName"
      placeholder="Enter your company name"
      autoComplete="organization"
      required
      fullWidth
      variant="outlined"
      color={companyNameError ? 'error' : 'primary'}
    />
  </FormControl>
)}

            </FormControl>
            <FormControl>
              <FormLabel htmlFor="password">Password</FormLabel>
              <TextField
              value={password}
              onChange={(e)=>setPassword(e.target.value)}
                error={passwordError}
                helperText={passwordErrorMessage}
                name="password"
                placeholder="••••••"
                type="password"
                id="password"
                autoComplete="current-password"
                autoFocus
                required
                fullWidth
                variant="outlined"
                color={passwordError ? 'error' : 'primary'}
              />
            </FormControl>
            <FormControlLabel
              control={<Checkbox value="remember" color="primary" />}
              label={<Typography variant="body2" color="text.secondary">By signing up, you agree to our <Link href="/terms">Terms of Service</Link> and <Link href="/privacy">Privacy Policy</Link>.</Typography>}
            />
            {/* <ForgotPassword open={open} handleClose={handleClose} /> */}
            <Button
              type="submit"
              fullWidth
              sx={{
                marginBottom: 2,
              }}
              variant="contained"
            >
            Sign up
            </Button >
            <Typography variant="body2" color="text.secondary" align="center"  sx={{cursor: 'pointer'}}>
              Already have an account? <Link onClick={() => navigate('/')}>Login</Link>
            </Typography>
          </Box>
         
          
            
        </Card>
      </SignupContainer>
    </ThemeProvider>
  );

}
