// src/utils/useEntityViewModel.js
import { useEffect, useState, useRef } from 'react';
import { useDispatch, useSelector } from 'react-redux';
export const useEntityViewModel = ({
  selectors,
  actions,
  initialFormState
}) => {
  const stableInitialFormState = useRef(initialFormState).current;
  const dispatch = useDispatch();

  const {
    selectAll,
    selectStatus,
    selectError,
    selectCurrent
  } = selectors;

  const {
    fetchAll,
    create,
    update,
    remove,
    setCurrent,
    clearCurrent
  } = actions;

  const entities = useSelector(selectAll);
  const status = useSelector(selectStatus);
  const error = useSelector(selectError);
  const currentEntity = useSelector(selectCurrent);

  const [formData, setFormData] = useState(initialFormState);

  useEffect(() => {
    if (status === 'idle') {
      dispatch(fetchAll());
    }
  }, [status, dispatch, fetchAll]);

  useEffect(() => {
  if (currentEntity) {
    setFormData(currentEntity);
  } else {
    setFormData(stableInitialFormState); // use stable ref
  }
}, [currentEntity]);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (currentEntity) {
      dispatch(update({ id: currentEntity.id, data: formData }));
    } else {
      dispatch(create(formData));
    }
    clearForm();
  };

  const handleEdit = (entity) => {
    dispatch(setCurrent(entity));
  };

  const handleDelete = (id) => {
    dispatch(remove(id));
  };

  const clearForm = () => {
    dispatch(clearCurrent());
    setFormData(initialFormState);
  };

  return {
    entities,
    status,
    error,
    formData,
    currentEntity,
    isEditing: !!currentEntity,
    handleInputChange,
    handleSubmit,
    handleEdit,
    handleDelete,
    clearForm,
    refreshEntities: () => dispatch(fetchAll())
  };
};
