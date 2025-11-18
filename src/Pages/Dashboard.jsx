import React, { useState, useEffect } from "react";
import {
  Box,
  Grid,
  Card,
  CardContent,
  Typography,
  Avatar,
  LinearProgress,
  Paper,
  List,
  ListItem,
  ListItemText,
  ListItemIcon,
  ListItemAvatar,
  Chip,
  IconButton,
  alpha,
  useTheme,
  Container
} from "@mui/material";
import {
  TrendingUp as TrendingUpIcon,
  People as PeopleIcon,
  School as SchoolIcon,
  Notifications as NotificationsIcon,
  CalendarToday as CalendarIcon,
  Assignment as AssignmentIcon,
  BarChart as BarChartIcon,
  MoreVert as MoreVertIcon,
  Add as AddIcon,
  Email as EmailIcon,
  Forum as ForumIcon,
} from "@mui/icons-material";
import { useNavigate } from "react-router-dom";
import axios from "axios";

const StatCard = ({ title, value, subtitle, icon, color, progress }) => {
  const theme = useTheme();
  
  return (
    <Card 
      sx={{ 
        borderRadius: 4,
        background: `linear-gradient(135deg, ${color} 0%, ${alpha(color, 0.7)} 100%)`,
        color: "white",
        position: "relative",
        overflow: "hidden",
        transition: "all 0.3s ease",
        "&:hover": {
          transform: "translateY(-4px)",
          boxShadow: `0 12px 40px ${alpha(color, 0.4)}`,
        }
      }}
    >
      <CardContent sx={{ p: 3, position: "relative", zIndex: 1 }}>
        <Box display="flex" justifyContent="space-between" alignItems="flex-start">
          <Box>
            <Typography variant="h6" fontWeight={600} sx={{ opacity: 0.9, mb: 1 }}>
              {title}
            </Typography>
            <Typography variant="h3" fontWeight="800" sx={{ mb: 1 }}>
              {value}
            </Typography>
            <Typography variant="body2" sx={{ opacity: 0.8 }}>
              {subtitle}
            </Typography>
          </Box>
          <Avatar
            sx={{
              bgcolor: "rgba(255,255,255,0.2)",
              backdropFilter: "blur(10px)",
              width: 60,
              height: 60,
            }}
          >
            {icon}
          </Avatar>
        </Box>
        {progress !== undefined && (
          <Box sx={{ mt: 2 }}>
            <LinearProgress 
              variant="determinate" 
              value={progress}
              sx={{
                height: 6,
                borderRadius: 3,
                bgcolor: "rgba(255,255,255,0.3)",
                "& .MuiLinearProgress-bar": {
                  bgcolor: "white",
                  borderRadius: 3,
                }
              }}
            />
          </Box>
        )}
      </CardContent>
    </Card>
  );
};

const RecentActivityItem = ({ icon, title, time, description, color }) => {
  return (
    <ListItem sx={{ px: 0, py: 2, borderBottom: "1px solid rgba(0,0,0,0.08)" }}>
      <ListItemAvatar>
        <Avatar sx={{ bgcolor: color, width: 44, height: 44 }}>
          {icon}
        </Avatar>
      </ListItemAvatar>
      <ListItemText
        primary={
          <Typography variant="subtitle1" fontWeight="600">
            {title}
          </Typography>
        }
        secondary={
          <Box>
            <Typography variant="body2" color="text.secondary" sx={{ mb: 0.5 }}>
              {description}
            </Typography>
            <Typography variant="caption" color="text.secondary">
              {time}
            </Typography>
          </Box>
        }
      />
    </ListItem>
  );
};

const QuickActionCard = ({ icon, title, subtitle, color, onClick }) => {
  return (
    <Card 
      sx={{ 
        borderRadius: 3,
        cursor: "pointer",
        transition: "all 0.3s ease",
        border: `1px solid ${alpha(color, 0.2)}`,
        "&:hover": {
          transform: "translateY(-2px)",
          boxShadow: `0 8px 24px ${alpha(color, 0.2)}`,
          border: `1px solid ${alpha(color, 0.4)}`,
        }
      }}
      onClick={onClick}
    >
      <CardContent sx={{ p: 3, textAlign: "center" }}>
        <Avatar
          sx={{
            bgcolor: alpha(color, 0.1),
            color: color,
            width: 60,
            height: 60,
            mx: "auto",
            mb: 2,
          }}
        >
          {icon}
        </Avatar>
        <Typography variant="h6" fontWeight="600" gutterBottom>
          {title}
        </Typography>
        <Typography variant="body2" color="text.secondary">
          {subtitle}
        </Typography>
      </CardContent>
    </Card>
  );
};

export default function Dashboard() {
  const [stats, setStats] = useState({
    totalStudents: 0,
    newEnrollments: 0,
    averageGrade: 0,
    completionRate: 0
  });
  const [loading, setLoading] = useState(true);
  const theme = useTheme();
  const navigate = useNavigate();

  const url = "https://691afb0c2d8d78557570f7d9.mockapi.io/api/student/Student";

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const fetchDashboardData = async () => {
    try {
      const res = await axios.get(url);
      const students = res.data;
      
      setStats({
        totalStudents: students.length,
        newEnrollments: students.filter(s => {
          const createdDate = new Date(s.createdAt);
          const today = new Date();
          return createdDate.toDateString() === today.toDateString();
        }).length,
        averageGrade: 85, // Mock data
        completionRate: 92 // Mock data
      });
    } catch (err) {
      console.error("Failed to fetch dashboard data");
    } finally {
      setLoading(false);
    }
  };

  const recentActivities = [
    {
      icon: <SchoolIcon />,
      title: "New Student Registered",
      description: "John Doe enrolled in Computer Science",
      time: "2 minutes ago",
      color: theme.palette.primary.main
    },
    {
      icon: <AssignmentIcon />,
      title: "Assignment Submitted",
      description: "Web Development assignment submitted by 45 students",
      time: "1 hour ago",
      color: theme.palette.success.main
    },
    {
      icon: <EmailIcon />,
      title: "New Message",
      description: "You have 3 unread messages from students",
      time: "3 hours ago",
      color: theme.palette.info.main
    },
    {
      icon: <CalendarIcon />,
      title: "Meeting Reminder",
      description: "Faculty meeting at 3:00 PM today",
      time: "5 hours ago",
      color: theme.palette.warning.main
    }
  ];

  const quickActions = [
    {
      icon: <AddIcon />,
      title: "Add Student",
      subtitle: "Register new student",
      color: theme.palette.primary.main,
      action: () => navigate("/add-student")
    },
    {
      icon: <PeopleIcon />,
      title: "View Students",
      subtitle: "Manage student records",
      color: theme.palette.success.main,
      action: () => navigate("/student-mock")
    },
    {
      icon: <AssignmentIcon />,
      title: "Assignments",
      subtitle: "Create new assignment",
      color: theme.palette.warning.main,
      action: () => console.log("Assignments clicked")
    },
    {
      icon: <BarChartIcon />,
      title: "Reports",
      subtitle: "View analytics",
      color: theme.palette.info.main,
      action: () => console.log("Reports clicked")
    }
  ];

  return (
    <Box
      sx={{
        minHeight: "100vh",
        background: "linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%)",
        py: 3,
      }}
    >
      <Container maxWidth="xl">
        {/* Header */}
        <Box sx={{ mb: 4 }}>
          <Typography 
            variant="h3" 
            fontWeight="800" 
            sx={{ 
              mb: 1,
              background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
              backgroundClip: "text",
              WebkitBackgroundClip: "text",
              color: "transparent",
            }}
          >
            Dashboard
          </Typography>
          <Typography variant="h6" color="text.secondary">
            Welcome back! Here's what's happening today.
          </Typography>
        </Box>

        {/* Statistics Cards */}
        <Grid container spacing={3} sx={{ mb: 4 }}>
          <Grid item xs={12} sm={6} lg={3}>
            <StatCard
              title="Total Students"
              value={stats.totalStudents}
              subtitle="+12% from last month"
              icon={<PeopleIcon />}
              color="#667eea"
              progress={72}
            />
          </Grid>
          <Grid item xs={12} sm={6} lg={3}>
            <StatCard
              title="New Enrollments"
              value={stats.newEnrollments}
              subtitle="Today's registrations"
              icon={<TrendingUpIcon />}
              color="#4caf50"
              progress={45}
            />
          </Grid>
          <Grid item xs={12} sm={6} lg={3}>
            <StatCard
              title="Average Grade"
              value={`${stats.averageGrade}%`}
              subtitle="Class performance"
              icon={<SchoolIcon />}
              color="#ff9800"
              progress={stats.averageGrade}
            />
          </Grid>
          <Grid item xs={12} sm={6} lg={3}>
            <StatCard
              title="Completion Rate"
              value={`${stats.completionRate}%`}
              subtitle="Course completion"
              icon={<BarChartIcon />}
              color="#9c27b0"
              progress={stats.completionRate}
            />
          </Grid>
        </Grid>

        <Grid container spacing={3}>
          {/* Quick Actions */}
          <Grid item xs={12} lg={4}>
            <Paper
              sx={{
                borderRadius: 4,
                p: 3,
                background: "rgba(255,255,255,0.9)",
                backdropFilter: "blur(10px)",
                boxShadow: "0 8px 32px rgba(0,0,0,0.1)",
              }}
            >
              <Box display="flex" justifyContent="space-between" alignItems="center" sx={{ mb: 3 }}>
                <Typography variant="h6" fontWeight="700">
                  Quick Actions
                </Typography>
                <Chip label="4 actions" size="small" color="primary" variant="outlined" />
              </Box>
              
              <Grid container spacing={2}>
                {quickActions.map((action, index) => (
                  <Grid item xs={6} key={index}>
                    <QuickActionCard
                      icon={action.icon}
                      title={action.title}
                      subtitle={action.subtitle}
                      color={action.color}
                      onClick={action.action}
                    />
                  </Grid>
                ))}
              </Grid>
            </Paper>
          </Grid>

          {/* Recent Activity */}
          <Grid item xs={12} lg={8}>
            <Paper
              sx={{
                borderRadius: 4,
                background: "rgba(255,255,255,0.9)",
                backdropFilter: "blur(10px)",
                boxShadow: "0 8px 32px rgba(0,0,0,0.1)",
                overflow: "hidden",
              }}
            >
              <Box 
                sx={{ 
                  p: 3, 
                  borderBottom: "1px solid rgba(0,0,0,0.08)",
                  background: "linear-gradient(135deg, rgba(102,126,234,0.05) 0%, rgba(118,75,162,0.05) 100%)"
                }}
              >
                <Box display="flex" justifyContent="space-between" alignItems="center">
                  <Typography variant="h6" fontWeight="700">
                    Recent Activity
                  </Typography>
                  <IconButton size="small">
                    <MoreVertIcon />
                  </IconButton>
                </Box>
              </Box>

              <List sx={{ p: 0 }}>
                {recentActivities.map((activity, index) => (
                  <RecentActivityItem
                    key={index}
                    icon={activity.icon}
                    title={activity.title}
                    description={activity.description}
                    time={activity.time}
                    color={activity.color}
                  />
                ))}
              </List>

              <Box sx={{ p: 2, textAlign: "center" }}>
                <Typography 
                  variant="body2" 
                  color="primary" 
                  sx={{ 
                    cursor: "pointer",
                    fontWeight: 600,
                    "&:hover": {
                      textDecoration: "underline"
                    }
                  }}
                >
                  View All Activities
                </Typography>
              </Box>
            </Paper>
          </Grid>
        </Grid>

        {/* Additional Stats Section */}
        <Grid container spacing={3} sx={{ mt: 2 }}>
          <Grid item xs={12} md={6}>
            <Paper
              sx={{
                borderRadius: 4,
                p: 3,
                background: "rgba(255,255,255,0.9)",
                backdropFilter: "blur(10px)",
                boxShadow: "0 8px 32px rgba(0,0,0,0.1)",
                height: "100%",
              }}
            >
              <Typography variant="h6" fontWeight="700" sx={{ mb: 3 }}>
                Student Distribution
              </Typography>
              <Box sx={{ display: "flex", flexDirection: "column", gap: 2 }}>
                {["Computer Science", "Engineering", "Business", "Arts"].map((dept, index) => (
                  <Box key={dept} sx={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                    <Typography variant="body2" fontWeight="600">
                      {dept}
                    </Typography>
                    <Box sx={{ display: "flex", alignItems: "center", gap: 2, width: "60%" }}>
                      <LinearProgress 
                        variant="determinate" 
                        value={[75, 60, 45, 30][index]}
                        sx={{
                          flexGrow: 1,
                          height: 8,
                          borderRadius: 2,
                          bgcolor: alpha(theme.palette.primary.main, 0.2),
                          "& .MuiLinearProgress-bar": {
                            bgcolor: ["#667eea", "#4caf50", "#ff9800", "#9c27b0"][index],
                            borderRadius: 2,
                          }
                        }}
                      />
                      <Typography variant="body2" fontWeight="600" color="text.secondary">
                        {[75, 60, 45, 30][index]}%
                      </Typography>
                    </Box>
                  </Box>
                ))}
              </Box>
            </Paper>
          </Grid>

          <Grid item xs={12} md={6}>
            <Paper
              sx={{
                borderRadius: 4,
                p: 3,
                background: "rgba(255,255,255,0.9)",
                backdropFilter: "blur(10px)",
                boxShadow: "0 8px 32px rgba(0,0,0,0.1)",
                height: "100%",
              }}
            >
              <Typography variant="h6" fontWeight="700" sx={{ mb: 3 }}>
                Upcoming Events
              </Typography>
              <Box sx={{ display: "flex", flexDirection: "column", gap: 2 }}>
                {[
                  { title: "Faculty Meeting", date: "Today, 3:00 PM", type: "Meeting" },
                  { title: "Project Submission", date: "Tomorrow, 11:59 PM", type: "Deadline" },
                  { title: "Workshop: Web Development", date: "Dec 15, 2:00 PM", type: "Workshop" }
                ].map((event, index) => (
                  <Box 
                    key={index}
                    sx={{ 
                      display: "flex", 
                      alignItems: "center", 
                      gap: 2,
                      p: 2,
                      borderRadius: 3,
                      border: "1px solid rgba(0,0,0,0.08)",
                      transition: "all 0.2s ease",
                      "&:hover": {
                        background: "rgba(102,126,234,0.05)",
                        borderColor: theme.palette.primary.main,
                      }
                    }}
                  >
                    <Avatar
                      sx={{
                        bgcolor: alpha(theme.palette.primary.main, 0.1),
                        color: theme.palette.primary.main,
                        width: 48,
                        height: 48,
                      }}
                    >
                      <CalendarIcon />
                    </Avatar>
                    <Box sx={{ flexGrow: 1 }}>
                      <Typography variant="subtitle1" fontWeight="600">
                        {event.title}
                      </Typography>
                      <Typography variant="body2" color="text.secondary">
                        {event.date}
                      </Typography>
                    </Box>
                    <Chip 
                      label={event.type} 
                      size="small" 
                      color={event.type === "Deadline" ? "error" : "primary"}
                      variant="outlined"
                    />
                  </Box>
                ))}
              </Box>
            </Paper>
          </Grid>
        </Grid>
      </Container>
    </Box>
  );
}