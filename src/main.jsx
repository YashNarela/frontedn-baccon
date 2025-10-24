import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { ToastContainer } from 'react-toastify';
createRoot(document.getElementById('root')).render(
<>

        <App />
        <ToastContainer
            position="top-right"
            autoClose={3000}
            hideProgressBar={false}
            newestOnTop={false}
            closeOnClick
            rtl={false}
            pauseOnFocusLoss
            draggable
            pauseOnHover
            className="text-sm sm:text-base"
            toastClassName="text-sm sm:text-base"
            bodyClassName="text-sm sm:text-base"
            style={{
                fontSize: '14px',
                // Reduce width on mobile
                width: 'auto',
                maxWidth: '90vw'
            }}
        />
</>
  

)
