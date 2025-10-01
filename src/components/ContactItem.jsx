import styles from "../components/ContactItem.module.css";

function ContactItem({
  contact: { name, lastname, phone, email, id },
  deletePermissionHandler,
}) {
  return (
    <div>
      <li className={styles.item}>
        <p>
          {name} {lastname}
        </p>
        <p>
          <span>📩</span>
          {email}
        </p>
        <p>
          <span>📞</span>
          {phone}
        </p>
        <button onClick={() => deletePermissionHandler(id)}>🗑️</button>
      </li>
    </div>
  );
}

export default ContactItem;
