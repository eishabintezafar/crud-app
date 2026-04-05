function UserForm({ user, onChange, onSubmit }) {
  return (
    <form onSubmit={onSubmit}>
      <input
        name="name"
        value={user.name}
        onChange={onChange}
        placeholder="Name"
      />
      <input
        name="email"
        value={user.email}
        onChange={onChange}
        placeholder="Email"
      />
      <button type="submit">Save</button>
    </form>
  );
}

export default UserForm;