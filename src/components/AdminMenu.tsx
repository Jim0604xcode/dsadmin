import { useState } from 'react';
import {
  Menu,
  MenuItemLink,
  useResourceDefinitions,
} from 'react-admin';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import ExpandLessIcon from '@mui/icons-material/ExpandLess';
import { Box, Collapse, List, ListItemButton, ListItemText } from '@mui/material';

const AdminMenu = () => {
  const resources = useResourceDefinitions();

  // 第一個折疊群組：貼文表（管理員看的）
  const [openPost, setOpenPost] = useState(false);
  const postResources = [
    'admin/life_moment_table',
    'admin/life_traj_table',
    'admin/message_to_you_table',
  ];

  // 第二個折疊群組：用戶相關表 + 匯總
  const [openUserRelated, setOpenUserRelated] = useState(false);
  const userRelatedResources = [
    'admin/user_life_moment_table',
    'admin/user_life_traj_table',
    'admin/user_message_to_you_table',
    'admin/post_and_ai_total_summary_table',
  ];

  // 其餘單獨顯示的資源（例如推送、審批等）
  const standaloneResources = Object.keys(resources).filter(
    (name) =>
      !postResources.includes(name) && 
      !userRelatedResources.includes(name)
  );

  return (
    <Menu>
      {/* 獨立項目（推送用戶、審批用戶等） */}
      {standaloneResources.map((name) => (
        <MenuItemLink
          key={name}
          to={`/${name}`}
          primaryText={resources[name].options?.label || name}
          leftIcon={resources[name].icon}
        />
      ))}

      {/* 第一組：貼文表 */}
      <Box>
        <ListItemButton onClick={() => setOpenPost(!openPost)}>
          <ListItemText primary="貼文表" />
          {openPost ? <ExpandLessIcon /> : <ExpandMoreIcon />}
        </ListItemButton>

        <Collapse in={openPost} timeout="auto" unmountOnExit>
          <List component="div" disablePadding>
            {postResources.map((name) => {
              const resource = resources[name];
              if (!resource) return null;

              return (
                <MenuItemLink
                  key={name}
                  to={`/${name}`}
                  primaryText={resource.options?.label || name}
                  leftIcon={resource.icon}
                  sx={{ pl: 4 }} // 縮進
                />
              );
            })}
          </List>
        </Collapse>
      </Box>

      {/* 第二組：用戶相關表 & 匯總（你想要的分組） */}
      <Box>
        <ListItemButton onClick={() => setOpenUserRelated(!openUserRelated)}>
          <ListItemText primary="用戶與統計" /> {/* 你可以改成喜歡的名字，例如「用戶貼文」或「統計匯總」 */}
          {openUserRelated ? <ExpandLessIcon /> : <ExpandMoreIcon />}
        </ListItemButton>

        <Collapse in={openUserRelated} timeout="auto" unmountOnExit>
          <List component="div" disablePadding>
            {userRelatedResources.map((name) => {
              const resource = resources[name];
              if (!resource) return null;

              return (
                <MenuItemLink
                  key={name}
                  to={`/${name}`}
                  primaryText={resource.options?.label || name}
                  leftIcon={resource.icon}
                  sx={{ pl: 4 }}
                />
              );
            })}
          </List>
        </Collapse>
      </Box>
    </Menu>
  );
};

export default AdminMenu;