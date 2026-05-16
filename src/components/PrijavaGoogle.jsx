import React, { useCallback, useState } from 'react'
import { LoginSocialGoogle } from "reactjs-social-login";
import { GoogleLoginButton } from "react-social-login-buttons";
import { useNavigate } from "react-router-dom";

const PrijavaGoogle = () => {
  const [provider, setProvider] = useState('')
  const [profile, setProfile] = useState(null)
  const navigateTo = useNavigate();

  const onLoginStart = useCallback(() => {
    alert('login start')
  }, [])


  return (
        <div className={`App ${provider && profile ? 'hide' : ''}`}>
          <h2 className='title'>Prijava preko socijalne mreže (Google)</h2>

          <LoginSocialGoogle
            isOnlyGetToken
            client_id={"CLIENT_ID"}
            redirect_uri={"http://localhost:3000"}
            onLoginStart={onLoginStart}
            onResolve={({ provider, data }) => {
              setProvider(provider)
              setProfile(data)
              navigateTo('/racungoogle');
            }}
            onReject={(err) => {
              console.log(err)
            }}
          >
            <GoogleLoginButton />
          </LoginSocialGoogle>
        </div>
  )
}

export default PrijavaGoogle;