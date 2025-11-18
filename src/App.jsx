import '@fontsource/roboto/300.css';
import '@fontsource/roboto/400.css';
import '@fontsource/roboto/500.css';
import '@fontsource/roboto/700.css';

import { BrowserRouter, Routes, Route } from 'react-router-dom';
import LoginPage from './Pages/Login';
import Register from './Pages/Register';
import ContactList from './Contact/ContactList';
import CreateContact from './Contact/CreateContact';
import EditContact from './Contact/EditContact';
import MockApi from './Pages/MockApi';
import Layout from './Pages/Layout';
import StudentMock from './StudentMock/StudentMock';
import AddStudent from './StudentMock/StudentAdd';
import Dashboard from './Pages/Dashboard'

function App() {
  return (
    <BrowserRouter>

      <Routes>

        {/* No Sidebar */}
        <Route path="/" element={<LoginPage />} />
        <Route path="/register" element={<Register />} />

        {/* Pages WITH Sidebar */}
        <Route
          path="/all-contacts"
          element={
            <Layout>
              <ContactList />
            </Layout>
          }
        />

        {/* <Route path="/chat/:contactId" element={<ChatPage />} /> */}

        <Route
          path="/dashboard"
          element={
            <Layout>
              <Dashboard />
            </Layout>
          }
        />


        <Route
          path="/create-contact"
          element={
            <Layout>
              <CreateContact />
            </Layout>
          }
        />
        <Route
          path="/student-mock"
          element={
            <Layout>
              <StudentMock />
            </Layout>
          }
        />

        <Route
          path="/edit-contact/:id"
          element={
            <Layout>
              <EditContact />
            </Layout>
          }
        />

        <Route
          path="/mockApi"
          element={
            <Layout>
              <MockApi />
            </Layout>
          }
        />

        <Route
          path="/add-student"
          element={
            <Layout>
              <AddStudent />
            </Layout>
          }
        />

      </Routes>
    </BrowserRouter>
  );
}

export default App;
