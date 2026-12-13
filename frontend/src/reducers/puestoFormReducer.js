export const INITIAL_PUESTO_FORM_STATE = {
  values: {
    nombre: '',
    platilloTipico: '',
    imagenUrl: '',
    zona: '',
    tipo: '',
    horario: '',
    descripcion: '',
  },
  errors: {},
  submitting: false,
  submitError: '',
};

export function puestoFormReducer(state, action) {
  switch (action.type) {
    case 'SET_FIELD': {
      const nextErrors = { ...state.errors };
      delete nextErrors[action.field];
      return {
        ...state,
        values: {
          ...state.values,
          [action.field]: action.value,
        },
        errors: nextErrors,
        submitError: '',
      };
    }
    case 'HYDRATE':
      return {
        ...INITIAL_PUESTO_FORM_STATE,
        values: {
          nombre: action.payload.nombre ?? '',
          platilloTipico: action.payload.platilloTipico ?? '',
          imagenUrl: action.payload.imagenUrl ?? '',
          zona: action.payload.zona ?? '',
          tipo: action.payload.tipo ?? '',
          horario: action.payload.horario === 'No definido' ? '' : (action.payload.horario ?? ''),
          descripcion: action.payload.descripcion ?? '',
        },
      };
    case 'SET_ERRORS':
      return {
        ...state,
        errors: action.errors,
        submitting: false,
      };
    case 'SUBMIT_START':
      return {
        ...state,
        submitting: true,
        submitError: '',
        errors: {},
      };
    case 'SUBMIT_SUCCESS':
      return {
        ...INITIAL_PUESTO_FORM_STATE,
      };
    case 'SUBMIT_ERROR':
      return {
        ...state,
        submitting: false,
        submitError: action.error || 'No se pudo guardar el puesto.',
      };
    case 'RESET':
      return {
        ...INITIAL_PUESTO_FORM_STATE,
      };
    default:
      return state;
  }
}
