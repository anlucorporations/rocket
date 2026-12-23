'use client';

import { useState, useEffect } from 'react';
import {
  Box,
  Container,
  CssBaseline,
  Button,
  TextField,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  Typography,
  CircularProgress,
  Alert,
  Select,
  MenuItem,
  InputAdornment,
  IconButton,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
} from '@mui/material';
import DeleteIcon from '@mui/icons-material/Delete';
import EditIcon from '@mui/icons-material/Edit';
import PersonIcon from '@mui/icons-material/Person';
import BusinessIcon from '@mui/icons-material/Business';
import EmailIcon from '@mui/icons-material/Email';
import PhoneIcon from '@mui/icons-material/Phone';
import LocationOnIcon from '@mui/icons-material/LocationOn';
import { customersApi, Customer } from '@/lib/api';

const SORT_OPTIONS = [
  { value: 'id', label: 'ID' },
  { value: 'company_name', label: 'Empresa' },
  { value: 'contact_name', label: 'Contacto' },
  { value: 'city', label: 'Ciudad' },
  { value: 'country', label: 'País' },
];

const ORDER_OPTIONS = [
  { value: 'ASC', label: 'Ascendente' },
  { value: 'DESC', label: 'Descendente' },
];

export default function Home() {
  const [customers, setCustomers] = useState<Customer[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [page, setPage] = useState(1);
  const [limit, setLimit] = useState(10);
  const [search, setSearch] = useState('');
  const [sort, setSort] = useState('id');
  const [order, setOrder] = useState('ASC');
  const [openDialog, setOpenDialog] = useState(false);
  const [editing, setEditing] = useState(false);
  const [currentCustomer, setCurrentCustomer] = useState<Customer>({
    company_name: '',
    contact_name: '',
    email: '',
    phone: '',
    address: '',
    city: '',
    country: '',
  });

  const fetchCustomers = async () => {
    setLoading(true);
    setError(null);
    try {
      const response = await customersApi.list({
        page,
        limit,
        search: search || undefined,
        sort,
        order,
      });
      setCustomers(response.data);
    } catch (err: any) {
      setError(err.response?.data || 'Error al cargar clientes');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCustomers();
  }, [page, limit, search, sort, order]);

  const handleCreate = () => {
    setEditing(false);
    setCurrentCustomer({
      company_name: '',
      contact_name: '',
      email: '',
      phone: '',
      address: '',
      city: '',
      country: '',
    });
    setOpenDialog(true);
  };

  const handleEdit = (customer: Customer) => {
    setEditing(true);
    setCurrentCustomer({ ...customer });
    setOpenDialog(true);
  };

  const handleDelete = async (id: number) => {
    if (!window.confirm('¿Estás seguro de que quieres eliminar este cliente?')) return;
    try {
      await customersApi.delete(id);
      fetchCustomers();
    } catch (err: any) {
      setError(err.response?.data || 'Error al eliminar cliente');
    }
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      if (editing && currentCustomer.id) {
        await customersApi.update(currentCustomer.id, currentCustomer);
      } else {
        await customersApi.create(currentCustomer);
      }
      setOpenDialog(false);
      fetchCustomers();
    } catch (err: any) {
      setError(err.response?.data || 'Error al guardar cliente');
    }
  };

  if (loading) {
    return (
      <Box sx={{ display: 'flex', justifyContent: 'center', paddingTop: 4 }}>
        <CircularProgress />
      </Box>
    );
  }

  return (
    <Box sx={{ minHeight: '100vh' }}>
      <CssBaseline />
      <Container maxWidth="lg" sx={{ my: 4 }}>
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
          <Typography variant="h4" component="h1" gutterBottom>
            Gestión de Clientes
          </Typography>
          <Button
            variant="contained"
            startIcon={<PersonIcon />}
            onClick={handleCreate}
            sx={{ ml: 1 }}
          >
            Nuevo Cliente
          </Button>
        </Box>

        {error && (
          <Alert severity="error" onClose={() => setError(null)} sx={{ mb: 2 }}>
            {error}
          </Alert>
        )}

        <Box sx={{ display: 'flex', gap: 2, mb: 2, flexWrap: 'wrap' }}>
          <TextField
            fullWidth
            label="Buscar por empresa"
            value={search}
            onChange={(e) => {
              setSearch(e.target.value);
              setPage(1);
            }}
            InputProps={{
              startAdornment: (
                <InputAdornment position="start">
                  <BusinessIcon />
                </InputAdornment>
              ),
            }}
            sx={{ minWidth: 200 }}
          />
          <Select
            value={sort}
            label="Ordenar por"
            onChange={(e) => setSort(e.target.value as string)}
            sx={{ minWidth: 150 }}
          >
            {SORT_OPTIONS.map((option) => (
              <MenuItem key={option.value} value={option.value}>
                {option.label}
              </MenuItem>
            ))}
          </Select>
          <Select
            value={order}
            label="Orden"
            onChange={(e) => setOrder(e.target.value as string)}
            sx={{ minWidth: 150 }}
          >
            {ORDER_OPTIONS.map((option) => (
              <MenuItem key={option.value} value={option.value}>
                {option.label}
              </MenuItem>
            ))}
          </Select>
          <Button
            variant="outlined"
            startIcon={<InputAdornment position="start"><BusinessIcon /></InputAdornment>}
            onClick={() => {
              setSearch('');
              setPage(1);
            }}
          >
            Limpiar
          </Button>
        </Box>

        <TableContainer component={Paper}>
          <Table stickyHeader aria-label="tabla de clientes">
            <TableHead>
              <TableRow>
                <TableCell>ID</TableCell>
                <TableCell>Empresa</TableCell>
                <TableCell>Contacto</TableCell>
                <TableCell>Email</TableCell>
                <TableCell>Teléfono</TableCell>
                <TableCell>Ciudad</TableCell>
                <TableCell>País</TableCell>
                <TableCell align="right">Acciones</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {customers.map((customer) => (
                <TableRow key={customer.id} hover>
                  <TableCell component="th" scope="row">
                    {customer.id}
                  </TableCell>
                  <TableCell>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                      <BusinessIcon sx={{ fontSize: 20 }} />
                      {customer.company_name}
                    </Box>
                  </TableCell>
                  <TableCell>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                      <PersonIcon sx={{ fontSize: 18 }} />
                      {customer.contact_name || '-'}
                    </Box>
                  </TableCell>
                  <TableCell>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                      <EmailIcon sx={{ fontSize: 18 }} />
                      {customer.email || '-'}
                    </Box>
                  </TableCell>
                  <TableCell>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                      <PhoneIcon sx={{ fontSize: 18 }} />
                      {customer.phone || '-'}
                    </Box>
                  </TableCell>
                  <TableCell>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                      <LocationOnIcon sx={{ fontSize: 18 }} />
                      {customer.city || '-'}
                    </Box>
                  </TableCell>
                  <TableCell>{customer.country || '-'}</TableCell>
                  <TableCell align="right">
                    <Box sx={{ display: 'flex', gap: 1 }}>
                      <IconButton size="small" onClick={() => handleEdit(customer)}>
                        <EditIcon />
                      </IconButton>
                      <IconButton size="small" color="error" onClick={() => handleDelete(customer.id!)}>
                        <DeleteIcon sx={{ color: 'inherit' }} />
                      </IconButton>
                    </Box>
                  </TableCell>
                </TableRow>
              ))}
              {customers.length === 0 && (
                <TableRow>
                  <TableCell colSpan={8} align="center">
                    No se encontraron clientes
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </TableContainer>

        <Box sx={{ mt: 3, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <Typography variant="body2">
            Mostrando {(page - 1) * limit + 1} - {Math.min(page * limit, customers.length)} de {customers.length}
          </Typography>
          <Box sx={{ display: 'flex', gap: 1 }}>
            <Button
              size="small"
              disabled={page === 1}
              onClick={() => setPage((p) => Math.max(1, p - 1))}
            >
              Anterior
            </Button>
            <Button
              size="small"
              onClick={() => setPage((p) => p + 1)}
            >
              Siguiente
            </Button>
          </Box>
        </Box>

        <Dialog
          open={openDialog}
          onClose={() => setOpenDialog(false)}
          maxWidth="sm"
          fullWidth
        >
          <DialogTitle sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            {editing ? 'Editar Cliente' : 'Nuevo Cliente'}
            <IconButton onClick={() => setOpenDialog(false)}>
              <DeleteIcon sx={{ color: 'inherit' }} />
            </IconButton>
          </DialogTitle>
          <form onSubmit={handleSave}>
            <DialogContent dividers>
              <TextField
                autoFocus
                margin="dense"
                id="company_name"
                label="Empresa *"
                fullWidth
                value={currentCustomer.company_name}
                onChange={(e) =>
                  setCurrentCustomer({ ...currentCustomer, company_name: e.target.value })
                }
                InputProps={{
                  startAdornment: (
                    <InputAdornment position="start">
                      <BusinessIcon />
                    </InputAdornment>
                  ),
                }}
                required
              />
              <TextField
                margin="dense"
                id="contact_name"
                label="Contacto"
                fullWidth
                value={currentCustomer.contact_name || ''}
                onChange={(e) =>
                  setCurrentCustomer({ ...currentCustomer, contact_name: e.target.value })
                }
                InputProps={{
                  startAdornment: (
                    <InputAdornment position="start">
                      <PersonIcon />
                    </InputAdornment>
                  ),
                }}
              />
              <TextField
                margin="dense"
                id="email"
                label="Email"
                type="email"
                fullWidth
                value={currentCustomer.email || ''}
                onChange={(e) =>
                  setCurrentCustomer({ ...currentCustomer, email: e.target.value })
                }
                InputProps={{
                  startAdornment: (
                    <InputAdornment position="start">
                      <EmailIcon />
                    </InputAdornment>
                  ),
                }}
              />
              <TextField
                margin="dense"
                id="phone"
                label="Teléfono"
                fullWidth
                value={currentCustomer.phone || ''}
                onChange={(e) =>
                  setCurrentCustomer({ ...currentCustomer, phone: e.target.value })
                }
                InputProps={{
                  startAdornment: (
                    <InputAdornment position="start">
                      <PhoneIcon />
                    </InputAdornment>
                  ),
                }}
              />
              <TextField
                margin="dense"
                id="address"
                label="Dirección"
                fullWidth
                value={currentCustomer.address || ''}
                onChange={(e) =>
                  setCurrentCustomer({ ...currentCustomer, address: e.target.value })
                }
                InputProps={{
                  startAdornment: (
                    <InputAdornment position="start">
                      <LocationOnIcon />
                    </InputAdornment>
                  ),
                }}
              />
              <TextField
                margin="dense"
                id="city"
                label="Ciudad"
                fullWidth
                value={currentCustomer.city || ''}
                onChange={(e) =>
                  setCurrentCustomer({ ...currentCustomer, city: e.target.value })
                }
              />
              <TextField
                margin="dense"
                id="country"
                label="País"
                fullWidth
                value={currentCustomer.country || ''}
                onChange={(e) =>
                  setCurrentCustomer({ ...currentCustomer, country: e.target.value })
                }
              />
            </DialogContent>
            <DialogActions>
              <Button onClick={() => setOpenDialog(false)}>Cancelar</Button>
              <Button type="submit" variant="contained">
                {editing ? 'Actualizar' : 'Crear'}
              </Button>
            </DialogActions>
          </form>
        </Dialog>
      </Container>
    </Box>
  );
}
