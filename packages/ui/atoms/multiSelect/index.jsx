import { Box } from '@mui/material';
import PropTypes from 'prop-types';
import { multiSelectBox_style } from './style';

export function MultiSelect(props) {
  const { data = [], roleId = [], handleChange = () => false } = props;

  return (
    <>
      <Box sx={multiSelectBox_style.roleSx}>
        {data.map((val, i) => (
          <Box
            id={val['label']}
            key={i}
            sx={{
              ...multiSelectBox_style.boxSx,
              fontSize: '14px',
              borderColor:
                roleId && roleId.some((item) => item === val?.value)
                  ? 'orangeTints.600'
                  : 'grey.400',
              backgroundColor:
                roleId && roleId.some((item) => item === val?.value)
                  ? 'orangeTints.50'
                  : 'common.white',
              color:
                roleId && roleId.some((item) => item === val?.value)
                  ? 'orangeTints.600'
                  : 'common.black',
              fontWeight: 500,
            }}
            onClick={() => handleChange('roleId', val?.value)}
          >
            {val['label']}
          </Box>
        ))}
      </Box>
    </>
  );
}
MultiSelect.propTypes = {
  data: PropTypes.array,
  roleId: PropTypes.array,
  handleChange: PropTypes.func,
};
