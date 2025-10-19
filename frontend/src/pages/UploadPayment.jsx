import React, { useState } from 'react'
import { uploadPayment } from '../api.js'

export default function UploadPayment() {
  const [file, setFile] = useState(null)

  const handleUpload = async () => {
    if (!file) return alert('Choose file first')
    try {
      await uploadPayment(file)
      alert('Payment uploaded!')
    } catch (err) {
      alert('Upload failed')
    }
  }

  return (
    <div className="container">
      <h2>Upload Payment Proof</h2>
      <input type="file" onChange={(e) => setFile(e.target.files[0])} />
      <button onClick={handleUpload}>Upload</button>
    </div>
  )
}
