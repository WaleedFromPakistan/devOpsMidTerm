"use client";

import { useState, useEffect } from 'react';
import Head from 'next/head';

const API_URL = '/api/contacts';
export default function PhoneBook() {
  // State for form data
  const [formData, setFormData] = useState({
    name: '',
    age: '',
    gender: 'Male', // Default gender
  });

  // State for the list of contacts
  const [contacts, setContacts] = useState([]);
  
  // State for loading and error messages
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [message, setMessage] = useState('');

  // --- Data Fetching (GET) ---
  const fetchContacts = async () => {
    setLoading(true);
    setError(null);
    try {
      const response = await fetch(API_URL);
      const data = await response.json();

      if (data.success) {
        setContacts(data.data);
      } else {
        setError('Failed to fetch contacts.');
      }
    } catch (err) {
      setError('An error occurred while connecting to the server.');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  // Fetch contacts on component mount
  useEffect(() => {
    fetchContacts();
  }, []);

  // --- Form Handling ---
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prevData) => ({
      ...prevData,
      [name]: name === 'age' ? parseInt(value) || '' : value, // Ensure age is a number
    }));
  };

  // --- Form Submission (POST) ---
  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage('');
    setError(null);

    // Basic validation
    if (!formData.name || !formData.age || !formData.gender) {
      setError('All fields are required.');
      return;
    }

    try {
      const response = await fetch(API_URL, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });

      const data = await response.json();

      if (data.success) {
        setMessage(`Contact "${data.data.name}" added successfully!`);
        setFormData({ name: '', age: '', gender: 'Male' }); // Reset form
        fetchContacts(); // Refresh the contact list
      } else {
        setError(`Failed to save contact: ${data.error || 'Server error'}`);
      }
    } catch (err) {
      setError('An error occurred during submission.');
      console.error(err);
    }
  };

  return (
    <div style={styles.container}>
      <Head>
        <title>DevOps Lab Phone Book</title>
      </Head>

      <main style={styles.main}>
        <h1 style={styles.title}>
          Simple DevOps Phone Book 📞
        </h1>
        <p style={styles.description}>
          Add contacts and see the list fetched from MongoDB via Next.js API.
        </p>

        {/* --- Status Messages --- */}
        {message && <p style={styles.successMessage}>{message}</p>}
        {error && <p style={styles.errorMessage}>Error: {error}</p>}

        {/* --- Contact Form --- */}
        <div style={styles.card}>
          <h2>Add New Contact</h2>
          <form onSubmit={handleSubmit} style={styles.form}>
            <div style={styles.inputGroup}>
              <label htmlFor="name" style={styles.label}>Name:</label>
              <input
                type="text"
                id="name"
                name="name"
                value={formData.name}
                onChange={handleChange}
                required
                style={styles.input}
              />
            </div>
            
            <div style={styles.inputGroup}>
              <label htmlFor="age" style={styles.label}>Age:</label>
              <input
                type="number"
                id="age"
                name="age"
                value={formData.age}
                onChange={handleChange}
                required
                min="1"
                style={styles.input}
              />
            </div>

            <div style={styles.inputGroup}>
              <label htmlFor="gender" style={styles.label}>Gender:</label>
              <select
                id="gender"
                name="gender"
                value={formData.gender}
                onChange={handleChange}
                required
                style={styles.input}
              >
                <option value="Male">Male</option>
                <option value="Female">Female</option>
                <option value="Other">Other</option>
              </select>
            </div>
            
            <button type="submit" style={styles.button}>Save Contact</button>
          </form>
        </div>

        {/* --- Contact List --- */}
        <h2 style={styles.listTitle}>Contact List ({contacts.length})</h2>
        {loading && <p>Loading contacts...</p>}
        {!loading && contacts.length === 0 && <p>No contacts found.</p>}
        
        <div style={styles.grid}>
          {!loading && contacts.map((contact) => (
            <div key={contact._id} style={styles.contactCard}>
              <h3>{contact.name}</h3>
              <p><strong>Age:</strong> {contact.age}</p>
              <p><strong>Gender:</strong> {contact.gender}</p>
            </div>
          ))}
        </div>
      </main>

      <footer style={styles.footer}>
        Powered by Next.js, Docker, and AKS
      </footer>
    </div>
  );
}

// Simple inline styles for basic structure (Replace with CSS Modules or Tailwind for professional UI)
const styles = {
    container: {
        minHeight: '100vh',
        padding: '0 0.5rem',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        backgroundColor: '#f8f9fa',
        color: '#343a40'
    },
    main: {
        padding: '5rem 0',
        flex: 1,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        width: '90%',
        maxWidth: '1000px',
    },
    title: {
        margin: '0',
        lineHeight: 1.15,
        fontSize: '3rem',
        textAlign: 'center',
        color: '#0070f3',
    },
    description: {
        textAlign: 'center',
        fontSize: '1.25rem',
        marginBottom: '2rem',
    },
    card: {
        padding: '1.5rem',
        textAlign: 'left',
        color: 'inherit',
        textDecoration: 'none',
        border: '1px solid #dee2e6',
        borderRadius: '10px',
        transition: 'color 0.15s ease, border-color 0.15s ease',
        width: '100%',
        marginBottom: '3rem',
        backgroundColor: '#ffffff',
        boxShadow: '0 4px 6px rgba(0, 0, 0, 0.1)',
    },
    form: {
        display: 'flex',
        flexDirection: 'column',
        gap: '15px',
    },
    inputGroup: {
        display: 'flex',
        flexDirection: 'column',
    },
    label: {
        marginBottom: '5px',
        fontWeight: 'bold',
    },
    input: {
        padding: '10px',
        borderRadius: '5px',
        border: '1px solid #ced4da',
        fontSize: '1rem',
    },
    button: {
        backgroundColor: '#0070f3',
        color: 'white',
        padding: '10px 15px',
        border: 'none',
        borderRadius: '5px',
        cursor: 'pointer',
        fontSize: '1.1rem',
        marginTop: '10px',
        transition: 'background-color 0.2s',
    },
    listTitle: {
        marginTop: '0',
        marginBottom: '1rem',
        borderBottom: '2px solid #0070f3',
        paddingBottom: '5px',
        width: '100%',
        textAlign: 'left',
    },
    grid: {
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))',
        gap: '20px',
        width: '100%',
    },
    contactCard: {
        padding: '1rem',
        border: '1px solid #adb5bd',
        borderRadius: '8px',
        backgroundColor: '#e9ecef',
    },
    successMessage: {
        color: 'green',
        backgroundColor: '#d4edda',
        border: '1px solid #c3e6cb',
        padding: '10px',
        borderRadius: '5px',
        width: '100%',
        textAlign: 'center',
    },
    errorMessage: {
        color: 'red',
        backgroundColor: '#f8d7da',
        border: '1px solid #f5c6cb',
        padding: '10px',
        borderRadius: '5px',
        width: '100%',
        textAlign: 'center',
    },
    footer: {
        width: '100%',
        height: '50px',
        borderTop: '1px solid #eaeaea',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        marginTop: '2rem',
        backgroundColor: '#e9ecef',
    }
};