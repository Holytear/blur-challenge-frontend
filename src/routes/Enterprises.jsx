import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { simpleAPICall } from '../utils/requesting'
import config from '../config/config'

const Enterprises = () => {
    const [companies, setCompanies] = useState([])
    const [showCreateModal, setShowCreateModal] = useState(false)
    const [showDetailsModal, setShowDetailsModal] = useState(false)
    const [selectedCompany, setSelectedCompany] = useState(null)
    const [loading, setLoading] = useState(false)
    const [formData, setFormData] = useState({
        title: '', phone: '', email: '', balance: '', address: '', taxNumber: '', taxProvince: '', taxDistrict: ''
    })
    const [errors, setErrors] = useState({})

    useEffect(() => { fetchCompanies() }, [])

    const fetchCompanies = async () => {
        try {
            setLoading(true)
            const data = await simpleAPICall({
                endpoint: `${config.api.baseUrl}${config.api.endpoints.companies}`,
                method: 'GET',
                options: {
                    headers: {
                        'Content-Type': 'application/json'
                    }
                }
            })
            setCompanies(data || [])
        } catch (error) {
            console.error('Şirketler getirilirken hata oluştu:', error)
        } finally {
            setLoading(false)
        }
    }

    const validateForm = () => {
        const newErrors = {}
        
        if (!formData.title.trim()) newErrors.title = 'Şirket adı gerekli'
        if (!formData.phone.trim()) newErrors.phone = 'Telefon numarası gerekli'
        if (!/^90\d{10}$/.test(formData.phone)) newErrors.phone = 'Telefon numarası 90 ile başlamalı ve 12 haneli olmalı'
        if (!formData.email.trim()) newErrors.email = 'E-posta gerekli'
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) newErrors.email = 'Geçerli bir e-posta adresi girin'
        if (!formData.balance || formData.balance <= 0) newErrors.balance = 'Geçerli bir bakiye girin'
        if (!formData.address.trim()) newErrors.address = 'Adres gerekli'
        if (!formData.taxNumber.trim()) newErrors.taxNumber = 'Vergi numarası gerekli'
        if (!/^\d{10}$/.test(formData.taxNumber)) newErrors.taxNumber = 'Vergi numarası 10 haneli olmalı'
        if (!formData.taxProvince.trim()) newErrors.taxProvince = 'Vergi dairesi ili gerekli'
        if (!formData.taxDistrict.trim()) newErrors.taxDistrict = 'Vergi dairesi ilçesi gerekli'

        setErrors(newErrors)
        return Object.keys(newErrors).length === 0
    }

    const handleInputChange = (e) => {
        const { name, value } = e.target
        setFormData(prev => ({
            ...prev,
            [name]: value
        }))
        
        // Hata varsa temizle
        if (errors[name]) {
            setErrors(prev => ({
                ...prev,
                [name]: ''
            }))
        }
    }

    const handleCreateCompany = async () => {
        if (!validateForm()) {
            // İlk hataya odaklan
            const firstErrorField = Object.keys(errors)[0]
            if (firstErrorField) {
                const element = document.getElementById(firstErrorField)
                if (element) {
                    element.focus()
                    element.scrollIntoView({ behavior: 'smooth', block: 'center' })
                }
            }
            return
        }

        try {
            setLoading(true)
            const result = await simpleAPICall({
                endpoint: `${config.api.baseUrl}${config.api.endpoints.companies}`,
                method: 'POST',
                body: formData,
                options: {
                    headers: {
                        'Content-Type': 'application/json'
                    }
                }
            })
            
            setShowCreateModal(false)
            setFormData({
                title: '',
                phone: '',
                email: '',
                balance: '',
                address: '',
                taxNumber: '',
                taxProvince: '',
                taxDistrict: ''
            })
            setErrors({})
            fetchCompanies()
        } catch (error) {
            console.error('Şirket oluşturulurken hata oluştu:', error)
            alert('Şirket oluşturulurken hata oluştu!')
        } finally {
            setLoading(false)
        }
    }

    const handleToggleStatus = async (companyId) => {
        try {
            setLoading(true)
            const result = await simpleAPICall({
                endpoint: `${config.api.baseUrl}${config.api.endpoints.companies}/${companyId}/toggle-status`,
                method: 'PUT',
                options: {
                    headers: {
                        'Content-Type': 'application/json'
                    }
                }
            })
            
            // Başarı mesajı göster
            if (result && result.message) {
                alert(result.message)
            }
            
            // Modal'ı kapat ve listeyi güncelle
            setShowDetailsModal(false)
            fetchCompanies()
        } catch (error) {
            console.error('Şirket durumu değiştirilirken hata oluştu:', error)
            alert('Şirket durumu değiştirilirken hata oluştu!')
        } finally {
            setLoading(false)
        }
    }

    const handleDeleteCompany = async (companyId) => {
        if (!window.confirm('Bu şirketi silmek istediğinizden emin misiniz?')) return

        try {
            await simpleAPICall({
                endpoint: `${config.api.baseUrl}${config.api.endpoints.companies}/${companyId}`,
                method: 'DELETE',
                options: {
                    headers: {
                        'Content-Type': 'application/json'
                    }
                }
            })
            setShowDetailsModal(false)
            fetchCompanies()
        } catch (error) {
            console.error('Şirket silinirken hata oluştu:', error)
        }
    }

    const openDetailsModal = (company) => {
        setSelectedCompany(company)
        setShowDetailsModal(true)
    }

    const formatDate = (dateString) => {
        const date = new Date(dateString)
        const hours = date.getHours().toString().padStart(2, '0')
        const minutes = date.getMinutes().toString().padStart(2, '0')
        const day = date.getDate().toString().padStart(2, '0')
        const month = (date.getMonth() + 1).toString().padStart(2, '0')
        const year = date.getFullYear()
        
        return `${hours}:${minutes} ${day}.${month}.${year}`
    }

    const isFormValid = () => {
        return Object.keys(errors).length === 0 && Object.values(formData).every(value => {
            if (typeof value === 'string') return value.trim() !== ''
            return value !== null && value !== undefined && value !== ''
        })
    }

    return (
        <div className="min-h-screen bg-gray-100 p-6">
            <div className="max-w-7xl mx-auto">
                {/* Başlık */}
                <div className="mb-8">
                    <h1 className="text-4xl font-bold text-gray-900 mb-2">Şirketler</h1>
                    <p className="text-lg text-gray-600">Şirket bilgilerini görüntüleyin ve yönetin</p>
                </div>

                {/* Navigasyon */}
                <div className="flex gap-4 mb-6">
                    <Link 
                        to="/" 
                        className="px-6 py-3 bg-gray-600 text-white rounded-lg hover:bg-gray-700 transition-colors duration-200"
                    >
                        Ana Sayfa
                    </Link>
                    <button 
                        onClick={() => setShowCreateModal(true)}
                        className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors duration-200"
                    >
                        Yeni Şirket Ekle
                    </button>
                </div>

                {/* Şirketler Tablosu */}
                <div className="bg-white rounded-lg shadow-md overflow-hidden">
                    <div className="overflow-x-auto">
                        <table className="min-w-full divide-y divide-gray-200" role="table" aria-label="Şirket listesi">
                            <thead className="bg-gray-50">
                                <tr>
                                    <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                        ŞİRKET ADI
                                    </th>
                                    <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                        BAKİYE
                                    </th>
                                    <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                        OLUŞTURULMA TARİHİ
                                    </th>
                                    <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                        DOĞRULANDI
                                    </th>
                                    <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                        AKTİF
                                    </th>
                                </tr>
                            </thead>
                            <tbody className="bg-white divide-y divide-gray-200">
                                {loading ? (
                                    <tr>
                                        <td colSpan="5" className="px-6 py-4 text-center text-gray-500" role="status" aria-live="polite">
                                            Yükleniyor...
                                        </td>
                                    </tr>
                                ) : companies.length === 0 ? (
                                    <tr>
                                        <td colSpan="5" className="px-6 py-4 text-center text-gray-500" role="status" aria-live="polite">
                                            Henüz şirket bulunmuyor
                                        </td>
                                    </tr>
                                ) : (
                                    companies.map((company) => (
                                        <tr 
                                            key={company.id} 
                                            onClick={() => openDetailsModal(company)}
                                            className="hover:bg-gray-50 cursor-pointer transition-colors duration-150"
                                            role="row"
                                            tabIndex={0}
                                            onKeyDown={(e) => {
                                                if (e.key === 'Enter' || e.key === ' ') {
                                                    e.preventDefault()
                                                    openDetailsModal(company)
                                                }
                                            }}
                                            aria-label={`${company.title} şirket detaylarını görüntüle`}
                                        >
                                            <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                                                {company.title}
                                            </td>
                                            <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                                                ₺{company.balance.toFixed(2)}
                                            </td>
                                            <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                                                {formatDate(company.createdAt)}
                                            </td>
                                            <td className="px-6 py-4 whitespace-nowrap">
                                                <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${
                                                    company.verified 
                                                        ? 'bg-green-100 text-green-800' 
                                                        : 'bg-red-100 text-red-800'
                                                }`}>
                                                    {company.verified ? 'Evet' : 'Hayır'}
                                                </span>
                                            </td>
                                            <td className="px-6 py-4 whitespace-nowrap">
                                                <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${
                                                    !company.disabled 
                                                        ? 'bg-green-100 text-green-800' 
                                                        : 'bg-red-100 text-red-800'
                                                }`}>
                                                    {!company.disabled ? 'Evet' : 'Hayır'}
                                                </span>
                                            </td>
                                        </tr>
                                    ))
                                )}
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>

            {/* Şirket Oluşturma Modal'ı */}
            {showCreateModal && (
                <div 
                    className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50"
                    role="dialog"
                    aria-modal="true"
                    aria-labelledby="create-company-title"
                >
                    <div className="bg-white rounded-lg p-6 w-full max-w-2xl max-h-[90vh] overflow-y-auto">
                        <h2 id="create-company-title" className="text-2xl font-bold mb-6">Yeni Şirket Ekle</h2>
                        
                        <form onSubmit={(e) => { e.preventDefault(); handleCreateCompany(); }} role="form" aria-label="Şirket oluşturma formu">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
                                <div>
                                    <label htmlFor="title" className="block text-sm font-medium text-gray-700 mb-2">
                                        Şirket Adı *
                                    </label>
                                    <input
                                        id="title"
                                        type="text"
                                        name="title"
                                        value={formData.title}
                                        onChange={handleInputChange}
                                        autoComplete="organization"
                                        aria-describedby={errors.title ? "title-error" : undefined}
                                        aria-invalid={!!errors.title}
                                        className={`w-full px-3 py-2 border rounded-md ${
                                            errors.title ? 'border-red-500' : 'border-gray-300'
                                        }`}
                                        placeholder="Şirket adını girin"
                                    />
                                    {errors.title && <p id="title-error" className="text-red-500 text-sm mt-1" role="alert">{errors.title}</p>}
                                </div>

                                <div>
                                    <label htmlFor="phone" className="block text-sm font-medium text-gray-700 mb-2">
                                        Telefon *
                                    </label>
                                    <input
                                        id="phone"
                                        type="tel"
                                        name="phone"
                                        value={formData.phone}
                                        onChange={handleInputChange}
                                        autoComplete="tel"
                                        aria-describedby={errors.phone ? "phone-error" : undefined}
                                        aria-invalid={!!errors.phone}
                                        className={`w-full px-3 py-2 border rounded-md ${
                                            errors.phone ? 'border-red-500' : 'border-gray-300'
                                        }`}
                                        placeholder="90xxxxxxxxxx"
                                    />
                                    {errors.phone && <p id="phone-error" className="text-red-500 text-sm mt-1" role="alert">{errors.phone}</p>}
                                </div>

                                <div>
                                    <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
                                        E-posta *
                                    </label>
                                    <input
                                        id="email"
                                        type="email"
                                        name="email"
                                        value={formData.email}
                                        onChange={handleInputChange}
                                        autoComplete="email"
                                        aria-describedby={errors.email ? "email-error" : undefined}
                                        aria-invalid={!!errors.email}
                                        className={`w-full px-3 py-2 border rounded-md ${
                                            errors.email ? 'border-red-500' : 'border-gray-300'
                                        }`}
                                        placeholder="Şirket e-posta adresini girin"
                                    />
                                    {errors.email && <p id="email-error" className="text-red-500 text-sm mt-1" role="alert">{errors.email}</p>}
                                </div>

                                <div>
                                    <label htmlFor="balance" className="block text-sm font-medium text-gray-700 mb-2">
                                        Bakiye (TL) *
                                    </label>
                                    <input
                                        id="balance"
                                        type="number"
                                        name="balance"
                                        value={formData.balance}
                                        onChange={handleInputChange}
                                        step="0.01"
                                        min="0"
                                        autoComplete="off"
                                        aria-describedby={errors.balance ? "balance-error" : undefined}
                                        aria-invalid={!!errors.balance}
                                        className={`w-full px-3 py-2 border rounded-md ${
                                            errors.balance ? 'border-red-500' : 'border-gray-300'
                                        }`}
                                        placeholder="Şirket bakiyesini girin"
                                    />
                                    {errors.balance && <p id="balance-error" className="text-red-500 text-sm mt-1" role="alert">{errors.balance}</p>}
                                </div>

                                <div className="md:col-span-2">
                                    <label htmlFor="address" className="block text-sm font-medium text-gray-700 mb-2">
                                        Adres *
                                    </label>
                                    <textarea
                                        id="address"
                                        name="address"
                                        value={formData.address}
                                        onChange={handleInputChange}
                                        rows="3"
                                        autoComplete="street-address"
                                        aria-describedby={errors.address ? "address-error" : undefined}
                                        aria-invalid={!!errors.address}
                                        className={`w-full px-3 py-2 border rounded-md ${
                                            errors.address ? 'border-red-500' : 'border-gray-300'
                                        }`}
                                        placeholder="Şirket adresini girin"
                                    />
                                    {errors.address && <p id="address-error" className="text-red-500 text-sm mt-1" role="alert">{errors.address}</p>}
                                </div>

                                <div>
                                    <label htmlFor="taxNumber" className="block text-sm font-medium text-gray-700 mb-2">
                                        Vergi Numarası *
                                    </label>
                                    <input
                                        id="taxNumber"
                                        type="text"
                                        name="taxNumber"
                                        value={formData.taxNumber}
                                        onChange={handleInputChange}
                                        autoComplete="off"
                                        aria-describedby={errors.taxNumber ? "taxNumber-error" : undefined}
                                        aria-invalid={!!errors.taxNumber}
                                        className={`w-full px-3 py-2 border rounded-md ${
                                            errors.taxNumber ? 'border-red-500' : 'border-gray-300'
                                        }`}
                                        placeholder="10 haneli vergi numarası"
                                    />
                                    {errors.taxNumber && <p id="taxNumber-error" className="text-red-500 text-sm mt-1" role="alert">{errors.taxNumber}</p>}
                                </div>

                                <div>
                                    <label htmlFor="taxProvince" className="block text-sm font-medium text-gray-700 mb-2">
                                        Vergi Dairesi İli *
                                    </label>
                                    <input
                                        id="taxProvince"
                                        type="text"
                                        name="taxProvince"
                                        value={formData.taxProvince}
                                        onChange={handleInputChange}
                                        autoComplete="address-level1"
                                        aria-describedby={errors.taxProvince ? "taxProvince-error" : undefined}
                                        aria-invalid={!!errors.taxProvince}
                                        className={`w-full px-3 py-2 border rounded-md ${
                                            errors.taxProvince ? 'border-red-500' : 'border-gray-300'
                                        }`}
                                        placeholder="Vergi dairesi ilini girin"
                                    />
                                    {errors.taxProvince && <p id="taxProvince-error" className="text-red-500 text-sm mt-1" role="alert">{errors.taxProvince}</p>}
                                </div>

                                <div>
                                    <label htmlFor="taxDistrict" className="block text-sm font-medium text-gray-700 mb-2">
                                        Vergi Dairesi İlçesi *
                                    </label>
                                    <input
                                        id="taxDistrict"
                                        type="text"
                                        name="taxDistrict"
                                        value={formData.taxDistrict}
                                        onChange={handleInputChange}
                                        autoComplete="address-level2"
                                        aria-describedby={errors.taxDistrict ? "taxDistrict-error" : undefined}
                                        aria-invalid={!!errors.taxDistrict}
                                        className={`w-full px-3 py-2 border rounded-md ${
                                            errors.taxDistrict ? 'border-red-500' : 'border-gray-300'
                                        }`}
                                        placeholder="Vergi dairesi ilçesini girin"
                                    />
                                    {errors.taxDistrict && <p id="taxDistrict-error" className="text-red-500 text-sm mt-1" role="alert">{errors.taxDistrict}</p>}
                                </div>
                            </div>

                            <div className="flex justify-end gap-3">
                                <button
                                    type="button"
                                    onClick={() => setShowCreateModal(false)}
                                    className="px-6 py-2 bg-gray-300 text-gray-700 rounded-md hover:bg-gray-400 transition-colors duration-200"
                                    aria-label="Form işlemini iptal et"
                                >
                                    İptal
                                </button>
                                <button
                                    type="submit"
                                    disabled={!isFormValid() || loading}
                                    className={`px-6 py-2 rounded-md transition-colors duration-200 ${
                                        isFormValid() && !loading
                                            ? 'bg-blue-600 text-white hover:bg-blue-700'
                                            : 'bg-gray-300 text-gray-500 cursor-not-allowed'
                                    }`}
                                    aria-label={loading ? 'Şirket ekleniyor' : 'Şirketi oluştur'}
                                >
                                    {loading ? 'Ekleniyor...' : 'Onay'}
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}

            {/* Şirket Detayları Modal'ı */}
            {showDetailsModal && selectedCompany && (
                <div 
                    className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50"
                    role="dialog"
                    aria-modal="true"
                    aria-labelledby="company-details-title"
                >
                    <div className="bg-white rounded-lg p-6 w-full max-w-2xl">
                        <h2 id="company-details-title" className="text-2xl font-bold mb-6">Şirket Detayları</h2>
                        
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">Şirket Adı</label>
                                <p className="text-gray-900">{selectedCompany.title}</p>
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">Telefon</label>
                                <p className="text-gray-900">{selectedCompany.phone}</p>
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">E-posta</label>
                                <p className="text-gray-900">{selectedCompany.email}</p>
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">Bakiye</label>
                                <p className="text-gray-900">₺{selectedCompany.balance.toFixed(2)}</p>
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">Doğrulandı</label>
                                <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${
                                    selectedCompany.verified 
                                        ? 'bg-green-100 text-green-800' 
                                        : 'bg-red-100 text-red-800'
                                }`}>
                                    {selectedCompany.verified ? 'Evet' : 'Hayır'}
                                </span>
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">Durum</label>
                                <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${
                                    !selectedCompany.disabled 
                                        ? 'bg-green-100 text-green-800' 
                                        : 'bg-red-100 text-red-800'
                                }`}>
                                    {!selectedCompany.disabled ? 'Aktif' : 'Pasif'}
                                </span>
                            </div>
                            <div className="md:col-span-2">
                                <label className="block text-sm font-medium text-gray-700 mb-1">Adres</label>
                                <p className="text-gray-900">{selectedCompany.address}</p>
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">Vergi Numarası</label>
                                <p className="text-gray-900">{selectedCompany.taxNumber}</p>
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">Vergi Dairesi</label>
                                <p className="text-gray-900">{selectedCompany.taxProvince} / {selectedCompany.taxDistrict}</p>
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">Oluşturulma Tarihi</label>
                                <p className="text-gray-900">{formatDate(selectedCompany.createdAt)}</p>
                            </div>
                        </div>

                        <div className="flex justify-end gap-3">
                            <button
                                onClick={() => handleToggleStatus(selectedCompany.id)}
                                disabled={loading}
                                className={`px-6 py-2 rounded-md transition-colors duration-200 ${
                                    loading 
                                        ? 'bg-gray-400 text-gray-600 cursor-not-allowed'
                                        : selectedCompany.disabled 
                                            ? 'bg-green-600 text-white hover:bg-green-700'
                                            : 'bg-orange-600 text-white hover:bg-orange-700'
                                }`}
                                aria-label={loading 
                                    ? 'İşlem devam ediyor' 
                                    : selectedCompany.disabled 
                                        ? 'Şirketi aktifleştir' 
                                        : 'Şirketi devre dışı bırak'
                                }
                            >
                                {loading 
                                    ? 'İşleniyor...' 
                                    : selectedCompany.disabled 
                                        ? 'Aktifleştir' 
                                        : 'Devre Dışı Bırak'
                                }
                            </button>
                            <button
                                onClick={() => handleDeleteCompany(selectedCompany.id)}
                                disabled={loading}
                                className={`px-6 py-2 rounded-md transition-colors duration-200 ${
                                    loading 
                                        ? 'bg-gray-400 text-gray-600 cursor-not-allowed'
                                        : 'bg-red-600 text-white hover:bg-red-700'
                                }`}
                                aria-label={loading ? 'İşlem devam ediyor' : 'Şirketi sil'}
                            >
                                {loading ? 'İşleniyor...' : 'Sil'}
                            </button>
                            <button
                                onClick={() => setShowDetailsModal(false)}
                                disabled={loading}
                                className={`px-6 py-2 rounded-md transition-colors duration-200 ${
                                    loading 
                                        ? 'bg-gray-400 text-gray-600 cursor-not-allowed'
                                        : 'bg-gray-300 text-gray-700 hover:bg-gray-400'
                                }`}
                                aria-label="Modal'ı kapat"
                            >
                                Kapat
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    )
}

export default Enterprises
