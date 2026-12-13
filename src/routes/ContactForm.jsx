import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { addDoc, collection, doc, updateDoc } from 'firebase/firestore'
import db from '../db'

function ContactForm({ contact }) {
  const navigate = useNavigate()
  const [firstName, setFirstName] = useState(contact ? contact.firstName : '')
  const [lastName, setLastName] = useState(contact ? contact.lastName : '')
  const [email, setEmail] = useState(contact ? contact.email : '')
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState('')
  const backPath = contact ? `/contacts/${contact.id}` : '/'

  function saveContact(event) {
    event.preventDefault()

    const data = {
      firstName: firstName.trim(),
      lastName: lastName.trim(),
      email: email.trim()
    }

    if (!data.firstName || !data.lastName || !data.email) {
      setError('Enter a first name, last name, and email.')
      return
    }

    setSaving(true)
    setError('')

    const save = contact
      ? updateDoc(doc(db, 'contacts', contact.id), data).then(() => contact.id)
      : addDoc(collection(db, 'contacts'), data).then(document => document.id)

    save
      .then(id => navigate(`/contacts/${id}`))
      .catch(() => {
        setError('Could not save this contact. Try again.')
        setSaving(false)
      })
  }

  return (
    <>
      <Link className="back-link" to={backPath}>
        {contact ? '← Contact details' : '← All contacts'}
      </Link>
      <h1>{contact ? 'Edit contact' : 'Add contact'}</h1>
      <form className="panel card contact-form" onSubmit={saveContact}>
        <label htmlFor="first-name">First name</label>
        <input
          id="first-name"
          value={firstName}
          onChange={event => setFirstName(event.target.value)}
          autoComplete="given-name"
          required
        />
        <label htmlFor="last-name">Last name</label>
        <input
          id="last-name"
          value={lastName}
          onChange={event => setLastName(event.target.value)}
          autoComplete="family-name"
          required
        />
        <label htmlFor="email">Email</label>
        <input
          id="email"
          type="email"
          value={email}
          onChange={event => setEmail(event.target.value)}
          autoComplete="email"
          required
        />
        {error && <p className="error" role="alert">{error}</p>}
        <div className="actions">
          <button className="button primary" type="submit" disabled={saving}>
            {saving ? 'Saving…' : 'Save contact'}
          </button>
          <Link className="button" to={backPath}>Cancel</Link>
        </div>
      </form>
    </>
  )
}

export default ContactForm
