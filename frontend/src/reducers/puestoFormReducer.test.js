import { describe, expect, it } from 'vitest';
import {
  INITIAL_PUESTO_FORM_STATE,
  puestoFormReducer,
} from './puestoFormReducer.js';

describe('puestoFormReducer', () => {
  it('actualiza un campo de manera inmutable y limpia su error', () => {
    const withErrors = {
      ...INITIAL_PUESTO_FORM_STATE,
      errors: { nombre: 'Requerido', zona: 'Requerida' },
      submitError: 'Error previo',
    };

    const next = puestoFormReducer(withErrors, {
      type: 'SET_FIELD',
      field: 'nombre',
      value: 'Tacos Don Juan',
    });

    expect(next.values.nombre).toBe('Tacos Don Juan');
    expect(next.errors.nombre).toBeUndefined();
    expect(next.errors.zona).toBe('Requerida');
    expect(next.submitError).toBe('');
    expect(withErrors.values.nombre).toBe('');
  });

  it('hidrata valores para edición y convierte horario "No definido" a vacío', () => {
    const next = puestoFormReducer(INITIAL_PUESTO_FORM_STATE, {
      type: 'HYDRATE',
      payload: {
        nombre: 'Lonches El Centro',
        platilloTipico: 'Lonche de adobada',
        imagenUrl: 'https://ejemplo.com/lonche.jpg',
        zona: 'Torreón',
        tipo: 'Desayunos y Almuerzos',
        horario: 'No definido',
        descripcion: 'Tradicionales desde 1990',
      },
    });

    expect(next.values.nombre).toBe('Lonches El Centro');
    expect(next.values.horario).toBe('');
    expect(next.values.tipo).toBe('Desayunos y Almuerzos');
  });

  it('maneja el ciclo SUBMIT_START -> SUBMIT_ERROR -> SUBMIT_SUCCESS', () => {
    const submitting = puestoFormReducer(INITIAL_PUESTO_FORM_STATE, {
      type: 'SUBMIT_START',
    });
    expect(submitting.submitting).toBe(true);

    const errored = puestoFormReducer(submitting, {
      type: 'SUBMIT_ERROR',
      error: 'Error de red',
    });
    expect(errored.submitting).toBe(false);
    expect(errored.submitError).toBe('Error de red');

    const succeeded = puestoFormReducer(errored, {
      type: 'SUBMIT_SUCCESS',
    });
    expect(succeeded).toEqual(INITIAL_PUESTO_FORM_STATE);
  });
});
