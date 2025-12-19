import { useMutation, useQueryClient } from '@tanstack/react-query';
import { Formik, Form, Field, ErrorMessage } from 'formik';
import * as Yup from 'yup';
import { editPost } from '../../services/postService';
import { Post } from '../../types/post';
import css from './EditPostForm.module.css'; // стилі тепер використовуються

interface EditPostFormProps {
  post: Post;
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

function EditPostForm({ post, onClose }: EditPostFormProps) {
  const queryClient = useQueryClient();
  const mutation = useMutation({
    mutationFn: editPost,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['posts'] });
      alert('Post edited successfully!');
      onClose();
    },
  });

  return (
    <Formik
      initialValues={{ title: post.title, body: post.body }}
      validationSchema={validationSchema}
      onSubmit={(values) => {
        mutation.mutate({ ...post, ...values });
      }}
    >
      {() => (
        <Form className={css.form}>
          <div className={css.formGroup}>
            <label htmlFor="title">Title</label>
            <Field
              id="title"
              name="title"
              className={css.input}
            />
            <ErrorMessage name="title" component="div" className={css.error} />
          </div>

          <div className={css.formGroup}>
            <label htmlFor="body">Content</label>
            <Field
              id="body"
              name="body"
              as="textarea"
              className={css.textarea}
            />
            <ErrorMessage name="body" component="div" className={css.error} />
          </div>

          <div className={css.actions}>
            <button
              type="button"
              onClick={onClose}
              className={css.cancelButton}
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={mutation.isPending}
              className={css.submitButton}
            >
              Edit post
            </button>
          </div>
        </Form>
      )}
    </Formik>
  );
}

export default EditPostForm;