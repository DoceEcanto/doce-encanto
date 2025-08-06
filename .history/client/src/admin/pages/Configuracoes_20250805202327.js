// Adicione os states no início:
const [logoFile, setLogoFile] = useState(null);
const [logoUploading, setLogoUploading] = useState(false);

// Adicione a função handleLogoChange:
const handleLogoChange = (e) => {
  const file = e.target.files[0];
  if (file) {
    setLogoFile(file);
    // Preview do logo
    const reader = new FileReader();
    reader.onload = (e) => {
      setFormData(prev => ({ ...prev, logo: e.target.result }));
    };
    reader.readAsDataURL(file);
  }
};

// Adicione a função handleLogoUpload:
const handleLogoUpload = async () => {
  if (!logoFile) return;

  setLogoUploading(true);
  try {
    const token = localStorage.getItem('adminToken');
    const result = await uploadService.uploadImage(logoFile, token);
    setFormData(prev => ({ ...prev, logo: result.url }));
    setLogoUploading(false);
  } catch (err) {
    setMessage('Erro ao fazer upload do logo: ' + err.message);
    setLogoUploading(false);
  }
};

// No formulário, substitua o campo de logo por:
<div className="mt-4">
  <label className="block text-gray-700 mb-2">Logo</label>
  <div className="flex items-center space-x-4">
    <input
      type="file"
      accept="image/*"
      onChange={handleLogoChange}
      className="flex-1"
    />
    {logoFile && (
      <button
        type="button"
        onClick={handleLogoUpload}
        disabled={logoUploading}
        className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600 transition disabled:opacity-50"
      >
        {logoUploading ? 'Enviando...' : 'Upload Logo'}
      </button>
    )}
  </div>
  
  {formData.logo && (
    <div className="mt-2">
      <img 
        src={formData.logo} 
        alt="Logo Preview" 
        className="h-12 object-contain"
      />
    </div>
  )}
</div>