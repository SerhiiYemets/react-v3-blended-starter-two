import { useMutation, useQueryClient } from '@tanstack/react-query';
import { Formik, Form, Field, ErrorMessage } from 'formik';
import * as Yup from 'yup';
import { createPost } from '../../services/postService';
import { Post } from '../../types/post';
import css from './CreatePostForm.module.css';  

interface CreatePostFormProps {
  onClose: () => void;
}

const validationSchema = Yup.object({
  title: Yup.string()
    .min(3, 'Minimum 3 characters')
    .max(50, 'Maximum 50 characters')
    .required('Required'),
  body: Yup.string()
    .max(500, 'Maximum 500 characters')
    .required('Required'),
});

function CreatePostForm({ onClose }: CreatePostFormProps) {
  const queryClient = useQueryClient();
  const mutation = useMutation({
    mutationFn: createPost,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['posts'] });
      alert('Post created successfully!');
      onClose();
    },
  });

  return (
    <Formik
      initialValues={{ title: '', body: '' }}
      validationSchema={validationSchema}
      onSubmit={(values, { resetForm }) => {
        mutation.mutate({ ...values, userId: 1 } as Omit<Post, 'id'>);
        resetForm();
      }}
    >
      {() => (
        <Form className={css.form}>
          <div className={css.formGroup}>
            <label htmlFor="title">Title</label>
            <Field id="title" name="title" className={css.input} />
            <ErrorMessage name="title" component="div" className={css.error} />
          </div>

          <div className={css.formGroup}>
            <label htmlFor="body">Content</label>
            <Field id="body" name="body" as="textarea" className={css.textarea} />
            <ErrorMessage name="body" component="div" className={css.error} />
          </div>

          <div className={css.actions}>
            <button type="button" onClick={onClose} className={css.cancelButton}>
              Cancel
            </button>
            <button
              type="submit"
              disabled={mutation.isPending}
              className={css.submitButton}
            >
              Create post
            </button>
          </div>
        </Form>
      )}
    </Formik>
  );
}

export default CreatePostForm;