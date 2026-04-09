import {BrowserRouter, Routes, Route} from 'react-router-dom';
import MainLayout from '../components/layout/MainLayout.tsx';


export default function AppRouter() {
return (
    <BrowserRouter>
    <Routes>
        <Route path='/' element={<MainLayout />}>

        </Route>

    </Routes>
    </BrowserRouter>
)
}