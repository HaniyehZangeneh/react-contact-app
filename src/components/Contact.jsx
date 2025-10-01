import { useState } from "react";
import ContactList from "./ContactList";
import { inputs } from "../constant/inputs";
import { v4 as uuidv4 } from "uuid";
import styles from "../components/Contact.module.css";

function Contact() {
  const [deletePermission, setDeletePermission] = useState("");
  const [contactToDelete, setContactToDelete] = useState(null);
  const [alert, setAlert] = useState("");
  const [contacts, setContacts] = useState([]);
  const [contact, setContact] = useState({
    id: "",
    name: "",
    lastname: "",
    email: "",
    phone: "",
  });

  const changeHandler = (event) => {
    const name = event.target.name;
    const value = event.target.value;

    setContact((contact) => ({ ...contact, [name]: value }));
  };

  const addHandler = () => {
    if (
      !contact.name ||
      !contact.lastname ||
      !contact.phone ||
      !contact.email
    ) {
      setAlert("Please fill in all fields with valid values.");
      return;
    }
    setAlert("");
    const newContact = { ...contact, id: uuidv4() };
    setContacts((contacts) => [...contacts, newContact]);
    setContact({
      id: "",
      name: "",
      lastname: "",
      email: "",
      phone: "",
    });
  };

  const removeAlertHandler = () => {
    setAlert("");
  };

  const deletePermissionHandler = (id) => {
    setDeletePermission("Are you you want to delete this contact");
    setContactToDelete(id);
  };

  const deleteHandler = (id) => {
    setContacts((contacts) => contacts.filter((contact) => contact.id !== id));
    setContactToDelete(id);
    setDeletePermission("");
  };

  const cancleDeleteHandler = () => {
    setDeletePermission("");
  };

  return (
    <div className={styles.container}>
      {deletePermission && (
        <div className={styles.deletePermission}>
          <p>{deletePermission}</p>
          <div className={styles.buttons}>
            <button
              className={styles.yesButton}
              onClick={() => deleteHandler(contactToDelete)}
            >
              Yes
            </button>
            <button className={styles.noButton} onClick={cancleDeleteHandler}>
              No
            </button>
          </div>
        </div>
      )}
      {alert && (
        <div className={styles.alert}>
          <span onClick={removeAlertHandler}>X</span>
          <p>{alert}</p>
        </div>
      )}
      <div className={styles.form}>
        {inputs.map((input, index) => (
          <input
            key={index}
            name={input.name}
            value={contact[input.name]}
            placeholder={input.placeholder}
            type={input.type}
            onChange={changeHandler}
          />
        ))}
        <button onClick={addHandler}>Add Contact</button>
      </div>
      <ContactList
        contacts={contacts}
        deletePermissionHandler={deletePermissionHandler}
      />
    </div>
  );
}

export default Contact;
