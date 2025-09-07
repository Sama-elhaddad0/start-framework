import React, { useState } from 'react';

export default function Contact() {
  const [formData, setFormData] = useState({
    username: '',
    userage: '',
    useremail: '',
    userpassword: ''
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Form Data Submitted:', formData);
    alert('Form submitted successfully!');
  };

  return (
    <div className="w-[70%] mt-10 p-6 bg-white rounded mx-auto">
      <h2 className="text-2xl font-bold mb-6 text-center">Contact Form</h2>
      <form onSubmit={handleSubmit} className="space-y-4">
        
        <div>
          <label className="block font-medium mb-1">Username</label>
          <input
            type="text"
            name="username"
            value={formData.username}
            onChange={handleChange}
            className="w-full border px-3 py-2 rounded"
            required
          />
        </div>

        <div>
          <label className="block font-medium mb-1">User Age</label>
          <input
            type="number"
            name="userage"
            value={formData.userage}
            onChange={handleChange}
            className="w-full border px-3 py-2 rounded"
            required
          />
        </div>

        <div>
          <label className="block font-medium mb-1">User Email</label>
          <input
            type="email"
            name="useremail"
            value={formData.useremail}
            onChange={handleChange}
            className="w-full border px-3 py-2 rounded"
            required
          />
        </div>

        <div>
          <label className="block font-medium mb-1">User Password</label>
          <input
            type="password"
            name="userpassword"
            value={formData.userpassword}
            onChange={handleChange}
            className="w-full border px-3 py-2 rounded"
            required
          />
        </div>

        <button
          type="submit"
          className="w-full bg-blue-600 text-white py-2 rounded x transition"
        >
          Submit
        </button>
      </form>
    </div>
  );
}
