import { useHomework } from '../../context/HomeworkContext';
import HomeworkItem from './HomeworkItem';

function HomeworkList() {
  const { homeworks } = useHomework();

  if (homeworks.length === 0) {
    return <div className="empty-state">还没有作业，点击下方按钮添加</div>;
  }

  return (
    <div className="hw-list">
      {homeworks.map(hw => (
        <HomeworkItem key={hw.id} homework={hw} />
      ))}
    </div>
  );
}

export default HomeworkList;
