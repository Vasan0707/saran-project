import { useState } from 'react'
import Card from '../../../components/ui/Card.jsx'
import Button from '../../../components/ui/Button.jsx'

function MedicalRecords() {
  const [files, setFiles] = useState([])

  function onUpload(e) {
    const newFiles = Array.from(e.target.files || [])
    setFiles(prev => [...prev, ...newFiles.map(f => ({ name: f.name, size: f.size }))])
  }

  return (
    <div className="container">
      <h2>Medical Records</h2>
      <Card>
        <div style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
          <input id="file" type="file" multiple onChange={onUpload} style={{ display: 'none' }} />
          <label htmlFor="file">
            <Button as="span">Upload files</Button>
          </label>
        </div>
        <ul style={{ marginTop: 16 }}>
          {files.map((f, idx) => (
            <li key={idx} style={{ padding: '8px 0', borderBottom: '1px solid #F3F4F6' }}>{f.name} ({Math.round(f.size/1024)} KB)</li>
          ))}
        </ul>
      </Card>
    </div>
  )
}

export default MedicalRecords
