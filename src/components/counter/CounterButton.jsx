import {PropTypes} from 'prop-types'

export default function CounterButton( {by = 3, incrementMethod, decremetnMethod}) {

    return (
        <div className="CounterButton">
            <div>
                <button className='counterButton' 
                        onClick={() => incrementMethod(by)}
                >+{by}</button>
            
                <button className='counterButton' 
                        onClick={() => decremetnMethod(by)}
                >-{by}</button>
            </div>
        </div>
    )
}

CounterButton.propTypes = {
  by: PropTypes.number
};
