import { List, Datagrid,TextField } from 'react-admin';
import type { ListProps } from 'react-admin';
const ByUserTotalSummaryList = (props: ListProps) => {
    
    return (
        <>
        <List {...props} 
        actions={false}
        pagination={false}
        >
            <Datagrid bulkActionButtons={false}>
                      <TextField source="lifeMomentPostCount" label="lifeMoment Post Count" />
                      <TextField source="lifeTrajectoryPostCount" label="lifeTrajectory Post Count" />
                      <TextField source="messageToYouPostCount" label="messageToYou Post Count" />
                      <TextField source="totalPosts" label="total Posts" />
                      <TextField source="totalAIFeedback" label="total AI Feedback" />
            </Datagrid>
        </List>
        </>
    )
}

export default ByUserTotalSummaryList