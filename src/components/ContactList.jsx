import ContactItem from "./ContactItem";
import styles from "../components/ContactList.module.css";

function ContactList({ contacts, deletePermissionHandler }) {
  console.log(contacts);
  return (
    <div className={styles.container}>
      <h3>Contacts List</h3>
      {contacts.length ? (
        <ul className={styles.contacts}>
          {contacts.map((contact) => (
            <ContactItem
              contact={contact}
              key={contact.id}
              deletePermissionHandler={deletePermissionHandler}
            />
          ))}
        </ul>
      ) : (
        <p className={styles.message}>No Contacts Yet</p>
      )}
    </div>
  );
}

export default ContactList;
