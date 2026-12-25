import { useState } from 'react'
import { Link } from 'react-router-dom'
import Button from '../../components/common/Button'
import LoginForm from '../../components/forms/LoginForm'
import './Login.css'
//show the login/register screen and lets the user choose Student or College 
export default function Login() {
  const [role, setRole] = useState('student')
  const [mode, setMode] = useState('login')
  const [isSubmitting, setIsSubmitting] = useState(false)

  // A fresh keyed form clears values and errors when the role or mode changes.
  function changeSelection(nextRole, nextMode) {
    setRole(nextRole)
    setMode(nextMode)
  }

  return (
    <main className="auth-page">
      <section className="auth-layout" aria-label="Account access">
        <aside className="welcome-panel">
          <div className="welcome-content">
            <Link className="brand" to="/" aria-label="AdmitFlow home">
              <span className="brand-mark" aria-hidden="true">A</span>
              <span>AdmitFlow</span>
            </Link>
            <div className="welcome-message">
              <p className="eyebrow">YOUR NEXT CHAPTER STARTS HERE</p>
              <h1>Make your next move count.</h1>
              <p className="welcome-copy">
                A simpler way for students and colleges to move forward together.
              </p>
            </div>
            <div className="welcome-foot">
              <span className="status-dot" aria-hidden="true" />
              A clearer path to what comes next
            </div>
          </div>
          <div className="panel-orbit orbit-one" aria-hidden="true" />
          <div className="panel-orbit orbit-two" aria-hidden="true" />
        </aside>

        <div className="form-panel">
          <div className="mobile-brand">
            <span className="brand-mark" aria-hidden="true">A</span>
            <span>AdmitFlow</span>
          </div>
          <div className="auth-form-wrap">
            <p className="eyebrow form-eyebrow">WELCOME TO ADMITFLOW</p>
            <h2>{mode === 'login' ? 'Welcome back' : 'Create your account'}</h2>
            <p className="form-intro">
              {mode === 'login'
                ? 'Sign in to pick up where you left off.'
                : 'A few details and you’re ready to get started.'}
            </p>

            <div className="role-selector" role="tablist" aria-label="Account type">
              {['student', 'college'].map((item) => (
                <Button
                  key={item}
                  role="tab"
                  aria-selected={role === item}
                  className={`role-tab${role === item ? ' active' : ''}`}
                  disabled={isSubmitting}
                  onClick={() => changeSelection(item, mode)}
                >
                  {item === 'student' ? 'Student' : 'College'}
                </Button>
              ))}
            </div>

            <div className="mode-selector" aria-label="Account action">
              {['login', 'register'].map((item) => (
                <Button
                  key={item}
                  aria-pressed={mode === item}
                  className={`mode-link${mode === item ? ' active' : ''}`}
                  disabled={isSubmitting}
                  onClick={() => changeSelection(role, item)}
                >
                  {item === 'login' ? 'Log in' : 'Register'}
                </Button>
              ))}
            </div>

            <LoginForm
              key={`${role}-${mode}`}
              role={role}
              mode={mode}
              onSubmittingChange={setIsSubmitting}
            />

            <p className="form-footer">
              {mode === 'login' ? 'New to AdmitFlow?' : 'Already have an account?'}{' '}
              <Button
                className="text-action"
                disabled={isSubmitting}
                onClick={() => changeSelection(role, mode === 'login' ? 'register' : 'login')}
              >
                {mode === 'login' ? 'Create an account' : 'Log in'}
              </Button>
            </p>
          </div>
          <p className="legal-note">
            By continuing, you agree to our Terms of Service and Privacy Policy.
          </p>
        </div>
      </section>
    </main>
  )
}
