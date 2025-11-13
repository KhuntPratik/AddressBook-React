import { useState } from 'react'
import '@fontsource/roboto/300.css';
import '@fontsource/roboto/400.css';
import '@fontsource/roboto/500.css';
import '@fontsource/roboto/700.css';
import LoginPage from './Pages/Login';
import Register from './Pages/Register';
import { BrowserRouter, Route, Router, Routes } from 'react-router-dom';
import Dashboard from './Pages/Dashboard.jsx';
import ProtectedRoute from './Pages/AuthContext.jsx';
import ContactList from './Contact/ContactList.jsx';
import CreateContact from './Contact/CreateContact.jsx';



function App() {

  return (
    <>

      <Routes>
        <Route path="/" element={<LoginPage />} />
        <Route path="/register" element={<Register />} />
        <Route
          path="/dashboard"
          element={
            <ProtectedRoute>
              <Dashboard />
            </ProtectedRoute>
          }
        />

        <Route path="/create-contact" element={<CreateContact />} />
        <Route path="/all-contacts" element={<ContactList />} />
        {/* <Route
          path="/contacts"
          element={
            <ProtectedRoute>
              <ContactList />
            </ProtectedRoute>
          }
        />
         <Route
          path="/contacts"
          element={
            <ProtectedRoute>
              <CreateContact />
            </ProtectedRoute>
          }
        /> */}
      </Routes>

    </>
  )
}

export default App
