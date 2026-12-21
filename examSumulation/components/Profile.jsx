import PersonalInfo from './PersonalInfo';
import Preferences from './Preferences';

export default function Profile({ data, handleChange }) {
    return (
        <>
            <h1>Student Profile:</h1>

            <PersonalInfo
                data={data}
                handleChange={handleChange}
            />

            <Preferences
                data={data}
                handleChange={handleChange}
            />

            <hr />

            <h2>Profile Summary:</h2>
            <p>Name: {data.name}</p>
            <p>Email: {data.email}</p>
            <p>Gender: {data.gender}</p>
        </>
    );
}