import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { collection, onSnapshot, query } from 'firebase/firestore'
import db from '../db'

function Contacts() {
  const [contacts, setContacts] = useState([])
  const [search, setSearch] = useState('')
  const [status, setStatus] = useState('Loading contacts…')

  useEffect(() => {
    const contactsQuery = query(collection(db, 'contacts'))
    const unsubscribe = onSnapshot(contactsQuery, snapshot => {
      const data = []
      snapshot.forEach(document => {
        data.push({ ...document.data(), id: document.id })
      })
      data.sort((a, b) => {
        const first = a.lastName.toLowerCase()
        const second = b.lastName.toLowerCase()

        if (first < second) return -1
        if (first > second) return 1
        return 0
      })
      setContacts(data)
      setStatus('')
    }, () => {
      setStatus('Could not load contacts. Refresh the page to try again.')
    })

    return unsubscribe
  }, [])

  const searchText = search.trim().toLowerCase()
  const matchingContacts = contacts.filter(contact => {
    const name = `${contact.firstName} ${contact.lastName}`.toLowerCase()
    return name.includes(searchText)
  })

  return (
    <>
      <div className="heading-row">
        <h1>Contacts</h1>
        <Link className="button primary" to="/contacts/new">Add contact</Link>
      </div>
      <section className="panel">
        <div className="search-box">
          <label htmlFor="search">Search contacts</label>
          <input
            id="search"
            type="search"
            placeholder="First or last name"
            value={search}
            onChange={event => setSearch(event.target.value)}
          />
        </div>
        {status && <p className="list-message" role="status">{status}</p>}
        {!status && matchingContacts.length === 0 && (
          <p className="list-message" role="status">
            {searchText ? 'No contacts match your search.' : 'No contacts yet.'}
          </p>
        )}
        {!status && matchingContacts.length > 0 && (
          <ul className="contact-list">
            {matchingContacts.map(contact => (
              <li key={contact.id}>
                <Link className="contact-link" to={`/contacts/${contact.id}`}>
                  <span className="initials" aria-hidden="true">
                    {contact.firstName[0]}{contact.lastName[0]}
                  </span>
                  <span>{contact.firstName} {contact.lastName}</span>
                  <span className="arrow" aria-hidden="true">›</span>
                </Link>
              </li>
            ))}
          </ul>
        )}
      </section>
    </>
  )
}

export default Contacts
