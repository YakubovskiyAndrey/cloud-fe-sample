import React, { useState, useEffect } from 'react';
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  TextField,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
} from '@mui/material';
import { User } from '../../api/types';

interface TaskFormProps {
  open: boolean;
  onClose: () => void;
  onSubmit: (title: string, userId: string) => void;
  users: User[];
}

const TaskForm: React.FC<TaskFormProps> = ({ open, onClose, onSubmit, users }) => {
  const [title, setTitle] = useState('');
  const [userId, setUserId] = useState('');

  useEffect(() => {
    if (open) {
      setTitle('');
      setUserId('');
    }
  }, [open]);

  const handleSubmit = () => {
    if (title.trim() && userId) {
      onSubmit(title.trim(), userId);
      onClose();
    }
  };

  return (
    <Dialog open={open} onClose={onClose} maxWidth="sm" fullWidth>
      <DialogTitle>Create Task</DialogTitle>
      <DialogContent>
        <TextField
          autoFocus
          margin="dense"
          label="Title"
          fullWidth
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          sx={{ mb: 2 }}
        />
        <FormControl fullWidth margin="dense">
          <InputLabel>User</InputLabel>
          <Select
            value={userId}
            label="User"
            onChange={(e) => setUserId(e.target.value)}
          >
            {users.map((user) => (
              <MenuItem key={user.id} value={user.id}>
                {user.name}
              </MenuItem>
            ))}
          </Select>
        </FormControl>
      </DialogContent>
      <DialogActions>
        <Button onClick={onClose}>Cancel</Button>
        <Button onClick={handleSubmit} variant="contained" disabled={!title.trim() || !userId}>
          Create
        </Button>
      </DialogActions>
    </Dialog>
  );
};

export default TaskForm;
