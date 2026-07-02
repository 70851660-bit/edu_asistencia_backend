import { supabase, supabaseAdmin } from '../config/supabase.js';

// Middleware para verificar token JWT de Supabase
export const verifyToken = async (req, res, next) => {
  try {
    const authHeader = req.headers.authorization;
    if (!authHeader) return res.status(401).json({ error: 'Token no proporcionado' });

    const token = authHeader.split(' ')[1];
    const { data: { user }, error } = await supabase.auth.getUser(token);
    
    if (error) throw error;

    // Obtener el rol del usuario desde la tabla profiles
    const { data: profile, error: profileError } = await supabase
      .from('profiles')
      .select('role')
      .eq('id', user.id)
      .single();

    if (profileError) throw profileError;

    req.user = { ...user, role: profile.role };
    next();
  } catch (error) {
    res.status(401).json({ error: 'No autorizado', details: error.message });
  }
};

// Middleware para verificar roles específicos
export const checkRole = (...roles) => {
  return (req, res, next) => {
    if (!roles.includes(req.user.role)) {
      return res.status(403).json({ error: 'Acceso denegado: rol insuficiente' });
    }
    next();
  };
};

// Registro de usuario (Solo Admin puede crear otros usuarios)
export const register = async (req, res) => {
  try {
    const { email, password, name, role } = req.body;

    // Crear usuario en Auth de Supabase
    const { data: authData, error: authError } = await supabaseAdmin.auth.admin.createUser({
      email,
      password,
      email_confirm: true // Auto-confirmar para el MVP
    });

    if (authError) throw authError;

    // Crear el perfil con el rol en la base de datos
    const { error: profileError } = await supabaseAdmin.from('profiles').insert([
      { id: authData.user.id, name, role }
    ]);

    if (profileError) throw profileError;

    res.status(201).json({ message: 'Usuario creado exitosamente', user: authData.user });
  } catch (error) {
    res.status(400).json({ error: 'Error al registrar usuario', details: error.message });
  }
};

// Login (Delega la verificación a Supabase)
export const login = async (req, res) => {
  try {
    const { email, password } = req.body;
    const { data, error } = await supabase.auth.signInWithPassword({ email, password });

    if (error) throw error;

    // Obtener el perfil para devolver el rol junto con la sesión
    const { data: profile } = await supabase.from('profiles').select('role, name').eq('id', data.user.id).single();

    res.json({ session: data.session, profile });
  } catch (error) {
    res.status(401).json({ error: 'Credenciales inválidas', details: error.message });
  }
};