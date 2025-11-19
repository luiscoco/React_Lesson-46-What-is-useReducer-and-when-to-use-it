export const initialFormState = {
  firstName: "",
  lastName: "",
  email: "",
  isSubmitting: false,
  error: null,
};

export function formReducer(state, action) {
  switch (action.type) {
    case "update_field": {
      return {
        ...state,
        [action.field]: action.value,
      };
    }
    case "start_submit": {
      return {
        ...state,
        isSubmitting: true,
        error: null,
      };
    }
    case "submit_success": {
      return {
        ...state,
        isSubmitting: false,
      };
    }
    case "submit_error": {
      return {
        ...state,
        isSubmitting: false,
        error: action.errorMessage,
      };
    }
    default: {
      return state;
    }
  }
}
