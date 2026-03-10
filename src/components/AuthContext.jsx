//The Context hook is for sharing state accross components
import React, { createContext, useContext, useState, useEffect } from 'react';
import supabase from '../config/supabaseClient';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
const AuthContext = createContext();

export const AuthContextProvider = ({ children }) => {
  const [session, setSession] = useState(undefined);

  // SignUp
  const signUpNewUser = async (
    dentistEmail,
    dentistPassword,
    dentistfullname,
    dentistspeciality,
    dentisttitle,
    dentistphone
  ) => {
    const { data, error } = await supabase.auth.signUp({
      email: dentistEmail,
      password: dentistPassword,
      options: {
        data: {
          fullname: dentistfullname,
          speciality: dentistspeciality,
          title: dentisttitle,
          phone: dentistphone,
          role: 'dentist',
        },
      },
    });
    if (error) {
      toast.error('There was a problem signing up');
      //console.log('There was a problem signing up', error);
      return { success: false, error };
    }
    return { success: true, data };
  };
  //Patient SignUp
  const signUpNewPatient = async (
    patientEmail,
    patientPassword,
    patientfullname,
    patientPhone
  ) => {
    const { data, error } = await supabase.auth.signUp({
      email: patientEmail,
      password: patientPassword,
      options: {
        data: {
          fullname: patientfullname,
          phone: patientPhone,
          role: 'patient',
        },
      },
    });
    if (error) {
      toast.error('There was a problem signing up');
      //console.log('There was a problem signing up', error);
      return { success: false, error };
    }
    return { success: true, data };
  };
  // Login
  const loginUser = async (email, password) => {
    const { data, error } = await supabase.auth.signInWithPassword({
      email: email,
      password: password,
    });
    if (error) {
      toast.error('Wrong Credentials', {
        position: 'top-center',
      });
      //alert('Error Logging In:', error.message);
      return { success: false, error };
    }
    //console.log('login success');
    toast.success('Login successful!', { position: 'top-center' });
    return { success: true, data };
  };

  const signOut = () => {
    const { error } = supabase.auth.signOut();
    if (error) {
      console.log('There was an error', error);
    }
  };
  useEffect(() => {
    supabase.auth.getSession().then(({ data: { session } }) => {
      setSession(session);
    });
    supabase.auth.onAuthStateChange((_event, session) => {
      setSession(session);
    });
  }, []);

  return (
    <AuthContext
      value={{ session, signUpNewUser, loginUser, signUpNewPatient, signOut }}
    >
      {children}{' '}
      {/**Children here represents the components that are going to be wrapped inside the AuthContext all the components that are going to use the session state provided by the AuthContext component */}
      <ToastContainer />
    </AuthContext>
  );
};

export const userAuth = () => {
  return useContext(AuthContext);
};
