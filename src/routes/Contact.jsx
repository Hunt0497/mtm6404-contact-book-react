import { useEffect, useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { deleteDoc, doc, getDoc } from 'firebase/firestore'
import db from '../db'
import ContactForm from './ContactForm'

function Contact({ editing }) {
  const { id } = useParams()
  const navigate = useNavigate()
  const [contact, setContact] = useState(null)
  const [status, setStatus] = useState('Loading contact…')
  const [deleting, setDeleting] = useState(false)
  const [error, setError] = useState('')

  useEffect(() => {
    let active = true
    setStatus('Loading contact…')
    setContact(null)
    setError('')

    getDoc(doc(db, 'contacts', id))
      .then(document => {
        if (!active) return

        if (document.exists()) {
          setContact({ ...document.data(), id: document.id })
        } else {
          setStatus('Contact not found.')
        }
      })
      .catch(() => {
        if (active) setStatus('Could not load this contact. Refresh the page to try again.')
      })

    return () => {
      active = false
    }
  }, [id])

  function deleteContact() {
    setDeleting(true)
    setError('')

    deleteDoc(doc(db, 'contacts', id))
      .then(() => navigate('/'))
      .catch(() => {
        setError('Could not delete this contact. Try again.')
        setDeleting(false)
      })
  }

  if (!contact || contact.id !== id) {
    return (
      <>
        <Link className="back-link" to="/">← All contacts</Link>
        <p role="status">{status}</p>
      </>
    )
  }

  if (editing) return <ContactForm key={id} contact={contact} />

  return (
    <>
      <Link className="back-link" to="/">← All contacts</Link>
      <h1>{contact.firstName} {contact.lastName}</h1>
      <section className="panel card">
        <p className="email-label">Email</p>
        <a className="email" href={`mailto:${contact.email}`}>{contact.email}</a>
        {error && <p className="error" role="alert">{error}</p>}
        <div className="actions">
          <Link className="button primary" to={`/contacts/${id}/edit`}>Edit contact</Link>
          <button className="button danger" type="button" onClick={deleteContact} disabled={deleting}>
            {deleting ? 'Deleting…' : 'Delete contact'}
          </button>
        </div>
      </section>
    </>
  )
}

export default Contact
