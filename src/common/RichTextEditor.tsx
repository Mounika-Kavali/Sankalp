/* eslint-disable @typescript-eslint/no-explicit-any */
/* eslint-disable react/jsx-props-no-spreading */
import {
  Controller, Control, FieldValues, FieldPath, FieldError
} from 'react-hook-form';
import { SxProps, Theme, Box } from '@mui/material';
import ReactQuill from 'react-quill';
import 'react-quill/dist/quill.snow.css';

interface RichTextEditorProps<
  TFieldValues extends FieldValues = FieldValues,
  TName extends FieldPath<TFieldValues> = FieldPath<TFieldValues>
> {
  name: TName;
  label: string;
  control: Control<TFieldValues>;
  defaultValue?: any;
  placeholder?: string;
  rows?: number;
  disabled?: boolean;
  readOnly?: boolean;
  required?: boolean;
  fullWidth?: boolean;
  sx?: SxProps<Theme>;
  validationHandler?: (_fieldName: TName) => void | Promise<void>;
  errorMessage?: string | null;
}

const quillModules = {
  toolbar: [
    [{ header: [1, 2, 3, false] }],
    ['bold', 'italic', 'underline', 'strike'],
    [{ list: 'ordered' }, { list: 'bullet' }],
    [{ align: [] }],
    ['link', 'code-block'],
    ['clean']
  ]
};
const quillFormats = [
  'header',
  'bold', 'italic', 'underline', 'strike',
  'list', 'bullet',
  'align',
  'link', 'code-block',
  'clean'
];

function RichTextEditor<
  TFieldValues extends FieldValues = FieldValues,
  TName extends FieldPath<TFieldValues> = FieldPath<TFieldValues>
>({
  name,
  label,
  control,
  defaultValue = '' as TFieldValues[TName],
  placeholder = '',
  rows = 1,
  disabled = false,
  readOnly = false,
  required = false,
  fullWidth = true,
  sx = {},
  validationHandler,
  errorMessage = null
}: Readonly<RichTextEditorProps<TFieldValues, TName>>) {
  return (
    <Controller<TFieldValues, TName>
      name={name}
      control={control}
      defaultValue={defaultValue as TFieldValues[TName]}
      render={({ field, fieldState }) => {
        const error = fieldState.error as FieldError | undefined;
        return (
          <Box
            sx={{
              padding: '8px 16px',
              width: fullWidth ? 'auto' : 'auto'
            }}
          >
            {label && (
            <Box
              sx={{
                fontWeight: 600,
                fontSize: '14px',
                lineHeight: '120%',
                letterSpacing: 0,
                marginBottom: '10px',
                color: error ? 'error.main' : '#0E132C'
              }}
            >
              {label}
              {' '}
              {required && (
              <span style={{ color: 'red', fontSize: '1rem' }}>*</span>
              )}
            </Box>
            )}
            <Box
              sx={{
                '.ql-toolbar': {
                  borderTopLeftRadius: 4,
                  borderTopRightRadius: 4,
                  backgroundColor: '#F2FBFF',
                  borderBlockWidth: 1,
                  borderColor: (readOnly || disabled) ? '#e5e5e5' : '#BDDFFF'
                },
                '.ql-container': {
                  borderBottomLeftRadius: 4,
                  borderBottomRightRadius: 4,
                  minHeight: rows * 24,
                  borderColor: (readOnly || disabled) ? '#e5e5e5' : '#BDDFFF'
                },
                '.ql-editor': {
                  minHeight: rows * 24,
                  backgroundColor: '#F2FBFF'
                },
                '&:hover .ql-toolbar, &:hover .ql-container': {
                  borderColor: error ? 'error.main' : (readOnly || disabled) ? '#a7a7a7' : '#60a5fa'
                },
                '& .ql-container.ql-focused': {
                  borderColor: error ? 'error.main' : (readOnly || disabled) ? '#a7a7a7' : '#3b82f6',
                  borderWidth: '2px'
                },
                transition: "all 0.3s ease-in-out",
                "&:hover": {
                  transform: "translateY(-2px)",
                  boxShadow: "0 4px 8px rgba(0, 0, 0, 0.1)"
                },
                mb: error?.message || errorMessage ? 3 : 0,
                ...sx
              }}
            >
              <ReactQuill
                theme="snow"
                value={field.value === 'N/A' ? '' : field.value || ''}
                onChange={(content) => {
                  field.onChange(content);
                  if (validationHandler) validationHandler(name);
                }}
                onBlur={() => {
                  field.onBlur();
                  if (validationHandler) validationHandler(name);
                }}
                modules={quillModules}
                formats={quillFormats}
                placeholder={placeholder}
                readOnly={readOnly || disabled}
              />
            </Box>
            {(error?.message || errorMessage) && (
              <Box sx={{
                mt: 0.5, ml: 1.75, color: 'error.main', fontSize: '0.75rem'
              }}
              >
                {error?.message || errorMessage}
              </Box>
            )}
          </Box>
        );
      }}
    />
  );
}

export default RichTextEditor;
