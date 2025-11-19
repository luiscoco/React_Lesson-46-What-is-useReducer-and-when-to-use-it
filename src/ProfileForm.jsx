import { useReducer } from "react";
import { formReducer, initialFormState } from "./formReducer";

export default function ProfileForm() {
  const [formState, dispatch] = useReducer(formReducer, initialFormState);

  function handleChange(event) {
    dispatch({
      type: "update_field",
      field: event.target.name,
      value: event.target.value,
    });
  }

  async function handleSubmit(event) {
    event.preventDefault();
    dispatch({ type: "start_submit" });
    try {
      // Fake async submit
      await new Promise((resolve) => setTimeout(resolve, 500));
      dispatch({ type: "submit_success" });
      alert(
        `Submitted: ${formState.firstName} ${formState.lastName} <${formState.email}>`
      );
    } catch (error) {
      dispatch({
        type: "submit_error",
        errorMessage: "Something went wrong.",
      });
    }
  }

  return (
    <form onSubmit={handleSubmit}>
      <input
        name="firstName"
        value={formState.firstName}
        onChange={handleChange}
        placeholder="First name"
      />
      <input
        name="lastName"
        value={formState.lastName}
        onChange={handleChange}
        placeholder="Last name"
      />
      <input
        name="email"
        value={formState.email}
        onChange={handleChange}
        placeholder="Email"
      />
      <button disabled={formState.isSubmitting}>
        {formState.isSubmitting ? "Submitting..." : "Submit"}
      </button>
      {formState.error && <p>{formState.error}</p>}
    </form>
  );
}
