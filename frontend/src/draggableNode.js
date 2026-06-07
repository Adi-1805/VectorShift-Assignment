// draggableNode.js
import LanguageIcon from '@mui/icons-material/Language';
import StorageIcon from '@mui/icons-material/Storage';
import FilterAltOutlinedIcon from '@mui/icons-material/FilterAltOutlined';
import InputIcon from '@mui/icons-material/Input';
import SmartToyIcon from '@mui/icons-material/SmartToy';
import EditNoteIcon from '@mui/icons-material/EditNote';
import AvTimerIcon from '@mui/icons-material/AvTimer';
import TransformIcon from '@mui/icons-material/Transform';
import OutputIcon from '@mui/icons-material/Output';
import SettingsIcon from '@mui/icons-material/Settings';

export const DraggableNode = ({ type, label }) => {
  const onDragStart = (event, nodeType) => {
    const appData = { nodeType }
    event.target.style.cursor = 'grabbing';
    event.dataTransfer.setData('application/reactflow', JSON.stringify(appData));
    event.dataTransfer.effectAllowed = 'move';
  };

  const getEmoji = (nodeType) => {
    switch (nodeType) {
      case 'customInput': return <InputIcon fontSize="medium" />;
      case 'llm': return <SmartToyIcon fontSize="medium" />;
      case 'customOutput': return <OutputIcon fontSize="medium" />;
      case 'text': return <EditNoteIcon fontSize="medium" />;
      case 'apiNode': return <LanguageIcon fontSize="medium" />;
      case 'databaseNode': return <StorageIcon fontSize="medium" />;
      case 'filterNode': return <FilterAltOutlinedIcon fontSize="medium" />;
      case 'transformNode': return <TransformIcon fontSize="medium" />;
      case 'timerNode': return <AvTimerIcon fontSize="medium" />;
      default: return <SettingsIcon fontSize="medium" />;
    }
  };

  return (
    <div
      className={`draggable-node ${type}`}
      onDragStart={(event) => onDragStart(event, type)}
      onDragEnd={(event) => (event.target.style.cursor = 'grab')}
      draggable
    >
      <span className="draggable-node-icon">{getEmoji(type)}</span>
      <span className="draggable-node-label">{label}</span>
    </div>
  );
};