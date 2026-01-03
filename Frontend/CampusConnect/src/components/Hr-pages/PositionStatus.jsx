import React, { useMemo, useState, useEffect } from 'react';
import {
  Box,
  Typography,
  Chip,
  Select,
  MenuItem,
  FormControl,
  CssBaseline
} from '@mui/material';
import { DataGrid } from '@mui/x-data-grid';
import MiniDrawer from '../../components/Drawer';
import api from '../../Api';
// import api from '../../Api';
const STATUS_LABELS = {
  pending: 'Pending',
  in_progress: 'In Progress',
  completed: 'Completed'
};

const PositionStatus = () => {
const [positions, setPositions] = useState([]);

  useEffect(() => {
    const fetchPositions = async () => {
      try {
        const response = await api.get('getAllPositionStatus');
        console.log('Full API Response:', response);
        
        if (response.data && Array.isArray(response.data.data)) {
          const apiPositions = response.data.data.map(item => ({
            id: item.application_id,
            student: item.student_name,
            jobTitle: item.job_title,
            rounds: [
              { name: 'First Screening Assessment', status: item.Screening_assessment?.toLowerCase() || 'pending' },
              { name: 'Technical', status: item.technical_round?.toLowerCase() || 'pending' },
              { name: 'HR Round', status: item.hr_round?.toLowerCase() || 'pending' }
            ]
          }));
          console.log('Transformed Positions:', apiPositions);
          setPositions(apiPositions);
        } else {
          console.error('Invalid API Response Structure:', response.data);
        }
      } catch (error) {
        console.error('Failed to fetch positions:', error);
      }
    };

    fetchPositions();
  }, []);

  const allRoundNames = useMemo(() => [
    'First Screening Assessment',
    'Technical',
    'HR Round'
  ], []);

  const updateRoundStatus = async (applicationId, roundName, newStatus) => {
    try {
      setPositions(prev =>
        prev.map(pos => {
          if (pos.id !== applicationId) return pos;
          const rounds = pos.rounds.map(r => r.name === roundName ? { ...r, status: newStatus } : r);
          return { ...pos, rounds };
        })
      );

      await api.put('updateRoundStatus', {
        application_id: applicationId,
        round_name: roundName,
        status: newStatus
      });
    } catch (error) {
      console.error('Failed to update round status:', error);
    }
  };

  const isPositionFilled = (position) => {
    for (const roundName of allRoundNames) {
      const round = position.rounds.find(r => r.name === roundName);
      if (!round || round.status !== 'completed') return false;
    }
    return true;
  };

  useEffect(() => {
  const fetchPositions = async () => {
    try {
      const response = api.get('/getAllPositionStatus');
      // Log the full response for debugging
      console.log('API Response:', response);

      if (response.data && response.data.data) {
        const apiPositions = response.data.data.map(item => ({
          id: item.application_id,
          student: item.student_name,
          jobTitle: item.job_title,
          rounds: [
            { name: 'First Screening Assessment', status: item.Screening_assessment },
            { name: 'Technical', status: item.technical_round },
            { name: 'HR Round', status: item.hr_round }
          ]
        }));
        setPositions(apiPositions);
        console.log('Fetched Positions:', apiPositions);
      } else {
        console.log('Fetched Positions: undefined');
      }
    } catch (error) {
      console.error('Failed to fetch positions:', error);
    }
  };

  fetchPositions();
}, []);

  const columns = useMemo(() => {
    const base = [
      { field: 'student', headerName: 'Student Name', flex: 1 },
      { field: 'jobTitle', headerName: 'Job Title', flex: 1 },
    ];

    const roundCols = allRoundNames.map((rName) => ({
      field: rName.replace(/\s+/g, '_'),
      headerName: rName,
      width: 200,
      renderCell: (params) => {
        const { row } = params;
        const positionId = row._positionId;
        const currentStatus = row[params.field] || 'pending';

        return (
          <Box sx={{ display: 'flex', flexDirection: 'column', gap: 0.5 }}>
            <FormControl size="small" sx={{ minWidth: 140 }}>
              <Select
                value={currentStatus}
                onChange={(e) => updateRoundStatus(positionId, rName, e.target.value)}
                size="small"
              >
                <MenuItem value="pending">{STATUS_LABELS.pending}</MenuItem>
                <MenuItem value="in_progress">{STATUS_LABELS.in_progress}</MenuItem>
                <MenuItem value="completed">{STATUS_LABELS.completed}</MenuItem>
              </Select>
            </FormControl>
          </Box>
        );
      }
    }));

    base.push(...roundCols);

    base.push({
      field: 'positionStatus',
      headerName: 'Position Status',
      width: 160,
      renderCell: (params) => (
        isPositionFilled(params.row._rawPosition) ? (
          <Chip label="Filled" color="success" size="small" />
        ) : (
          <Chip label="In Progress" color="warning" size="small" />
        )
      )
    });

    return base;
  }, [allRoundNames, positions]);

  const rows = positions.map((pos) => {
    const row = {
      id: pos.id,
      _positionId: pos.id,
      _rawPosition: pos,
      student: pos.student,
      jobTitle: pos.jobTitle,
    };

    allRoundNames.forEach((rName) => {
      row[rName.replace(/\s+/g, '_')] = (pos.rounds.find(r => r.name === rName) || {}).status || 'pending';
    });

    return row;
  });

  return (
    <MiniDrawer>
      <CssBaseline />
      <Box
        component="main"
        sx={{
          flexGrow: 1,
          p: { xs: 1, sm: 4 },
          minHeight: '100vh',
          display: 'flex',
          flexDirection: 'column',
          backgroundColor: '#f9fafc',
        }}
      >
        <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 3 }}>
          <Typography variant="h4" gutterBottom sx={{ fontWeight: 600, color: '#2d3a4a' }}>
            Position Status
          </Typography>
        </Box>

        <Box sx={{ width: '100%' }}>
          <DataGrid
            rows={rows}
            columns={columns}
            autoHeight
            disableRowSelectionOnClick
            pageSizeOptions={[5, 10]}
            initialState={{ pagination: { paginationModel: { pageSize: 5 } } }}
            sx={{
              '& .MuiDataGrid-columnHeaders': { backgroundColor: '#dff3ef', fontWeight: 'bold' },
              '& .MuiDataGrid-footerContainer': { backgroundColor: '#f0f4fa' },
              border: 'none'
            }}
          />
        </Box>
      </Box>
    </MiniDrawer>
  );
};

export default PositionStatus;