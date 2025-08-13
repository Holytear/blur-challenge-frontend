import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom'
import Enterprises from './routes/Enterprises'

function App() {
    return (
        <Router>
            <div className="flex w-full h-screen justify-center items-center text-gray-950 bg-gray-200">
                <Routes>
                    <Route path="/" element={
                        <div className='flex flex-col items-center w-full max-w-[1280px] gap-5'>
                            <div className='flex flex-col w-full max-w-[900px] p-5 px-3 md:px-8 rounded-lg bg-gray-100 shadow-md drop-shadow-md hover:shadow-lg hover:drop-shadow-lg transition-all duration-300'>
                                <span className='text-xl font-bold'>Blur Teknoloji</span>
                                <span className='text-lf font-semibold'>Tam Zamanlı Full-Stack Pozisyonu</span>
                                <span className='font-semibold'>Kodlama Mülakatı</span>
                            </div>

                            <div className='flex flex-col w-full max-w-[900px] p-5 px-3 md:px-8 rounded-lg bg-gray-100 shadow-md drop-shadow-md hover:shadow-lg hover:drop-shadow-lg transition-all duration-300'>
                                <span>Mülakat kodlama mücadelesine hoşgeldiniz!</span>
                                <span>Proje içerik ve gerekçelerini <code>README.md</code> dosyasında bulabilirsiniz.</span>
                                <span className='font-semibold'>Başarılar dileriz!</span>
                            </div>
                            
                            <div className='flex flex-col w-full max-w-[900px] p-5 px-3 md:px-8 rounded-lg bg-gray-100 shadow-md drop-shadow-md hover:shadow-lg hover:drop-shadow-lg transition-all duration-300'>
                                <span>Oluşturacağınız yeni sayfaya erişim sağlayacak öğeyi (buton, link vs.) buraya ekleyiniz.</span>
                                <Link 
                                    to="/enterprises" 
                                    className="mt-4 px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors duration-200 text-center font-semibold"
                                >
                                    Şirketler Sayfasına Git
                                </Link>
                            </div>
                        </div>
                    } />
                    <Route path="/enterprises" element={<Enterprises />} />
                </Routes>
            </div>
        </Router>
    )
}

export default App
