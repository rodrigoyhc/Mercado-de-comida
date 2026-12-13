import { describe, expect, it } from 'vitest';
import {
  getSafeImageSrc,
  isSafeImageUrl,
  validateLoginForm,
  validatePuestoForm,
  validateRegisterForm,
} from './validators.js';

describe('validators', () => {
  it('bloquea esquemas peligrosos y SVG en URLs de imagen', () => {
    expect(isSafeImageUrl('javascript:alert(1)')).toBe(false);
    expect(isSafeImageUrl('data:text/html,<script>alert(1)</script>')).toBe(false);
    expect(isSafeImageUrl('data:image/svg+xml;base64,PHN2Zz4=')).toBe(false);
    expect(getSafeImageSrc('javascript:alert(1)')).toBe('');
  });

  it('acepta URLs https, localhost http, orígenes en allow-list y data URLs jpeg/png/webp', () => {
    expect(isSafeImageUrl('https://ejemplo.com/foto.jpg')).toBe(true);
    expect(isSafeImageUrl('http://127.0.0.1:3000/foto.png')).toBe(true);
    expect(isSafeImageUrl('http://203.0.113.10/foto.jpg')).toBe(false);
    expect(
      isSafeImageUrl('http://203.0.113.10/foto.jpg', ['http://203.0.113.10'])
    ).toBe(true);
    expect(isSafeImageUrl('data:image/jpeg;base64,/9j/4AAQSkZJRg==')).toBe(true);
    expect(getSafeImageSrc(' https://ejemplo.com/foto.jpg ')).toBe(
      'https://ejemplo.com/foto.jpg'
    );
  });

  it('valida campos requeridos y enums de swagger.yaml en validatePuestoForm', () => {
    const invalid = validatePuestoForm({
      nombre: '',
      platilloTipico: '',
      zona: 'Invalida',
      tipo: 'Otro',
      descripcion: '',
      imagenUrl: 'javascript:alert(1)',
    });

    expect(invalid.nombre).toBeDefined();
    expect(invalid.platilloTipico).toBeDefined();
    expect(invalid.zona).toBeDefined();
    expect(invalid.tipo).toBeDefined();
    expect(invalid.descripcion).toBeDefined();
    expect(invalid.imagenUrl).toBeDefined();

    const valid = validatePuestoForm({
      nombre: 'Tacos Don Juan',
      platilloTipico: 'Tacos al pastor',
      zona: 'Torreón',
      tipo: 'Tacos',
      descripcion: 'Preparados al momento',
      imagenUrl: 'https://ejemplo.com/tacos.jpg',
    });

    expect(valid).toEqual({});

    expect(
      validatePuestoForm({
        nombre: 'Quesadillas Doña Mary',
        platilloTipico: 'Quesadilla de rajas',
        zona: 'Centro',
        tipo: 'Quesadillas',
        descripcion: 'Tortillas hechas a mano',
        imagenUrl: '',
      })
    ).toEqual({});

    expect(
      validatePuestoForm({
        nombre: 'Nevería La Plaza',
        platilloTipico: 'Nieve de garrafa',
        zona: 'Alameda',
        tipo: 'Nieve',
        descripcion: 'Sabores naturales',
        imagenUrl: '',
      })
    ).toEqual({});

    const removedType = validatePuestoForm({
      nombre: 'Asador Norte',
      platilloTipico: 'Corte',
      zona: 'Torreón',
      tipo: 'Parrilla',
      descripcion: 'Al carbón',
      imagenUrl: '',
    });
    expect(removedType.tipo).toBeDefined();
  });

  it('valida formularios de login y registro', () => {
    expect(Object.keys(validateLoginForm({ email: 'mal', password: '' }))).toEqual([
      'email',
      'password',
    ]);
    expect(
      validateLoginForm({ email: 'admin@mercado.mx', password: 'secret' })
    ).toEqual({});

    expect(
      Object.keys(
        validateRegisterForm({
          nombre: '',
          email: 'bad',
          username: 'ab',
          password: '123',
        })
      )
    ).toEqual(['nombre', 'email', 'username', 'password']);
  });
});
