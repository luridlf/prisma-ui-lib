import { useState } from 'react';
import {
  Button,
  Input,
  Card,
  Badge,
  Alert,
  Spinner,
  Modal,
  Avatar,
  FileUpload,
  TextArea,
} from 'prisma-ui-lib';

const App = () => {
  const [modalOpen, setModalOpen] = useState(false);
  const [alertOpen, setAlertOpen] = useState(true);
  const [alertType, setAlertType] = useState('info');

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="bg-gradient-to-r from-primary to-primary-container text-on-primary p-8">
        <div className="max-w-6xl mx-auto">
          <h1 className="text-4xl font-bold mb-2">Prisma UI Lib</h1>
          <p className="text-on-primary/90">
            Componentes UI reutilizables para el proyecto P.R.I.S.M.A
          </p>
        </div>
      </header>

      {/* Content */}
      <main className="max-w-6xl mx-auto p-8">
        <div className="space-y-12">
          {/* Buttons Section */}
          <section>
            <h2 className="text-2xl font-bold text-on-surface mb-4">Buttons</h2>
            <Card variant="elevated">
              <div className="space-y-4">
                <div className="flex flex-wrap gap-4">
                  <Button>Primary</Button>
                  <Button variant="secondary">Secondary</Button>
                  <Button variant="outline">Outline</Button>
                  <Button variant="ghost">Ghost</Button>
                  <Button variant="danger">Danger</Button>
                </div>

                <div className="flex flex-wrap gap-4">
                  <Button size="sm">Small</Button>
                  <Button size="md">Medium</Button>
                  <Button size="lg">Large</Button>
                </div>

                <div className="flex flex-wrap gap-4">
                  <Button disabled>Disabled</Button>
                  <Button loading>Loading...</Button>
                  <Button fullWidth>Full Width</Button>
                </div>
              </div>
            </Card>
          </section>

          {/* Input Section */}
          <section>
            <h2 className="text-2xl font-bold text-on-surface mb-4">Inputs</h2>
            <Card variant="elevated">
              <div className="space-y-4">
                <Input label="Email" type="email" placeholder="your@email.com" />
                <Input label="With Error" error="This field is required" />
                <Input label="Disabled" disabled placeholder="Can't edit me" />
              </div>
            </Card>
          </section>

          {/* Card Section */}
          <section>
            <h2 className="text-2xl font-bold text-on-surface mb-4">Cards</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <Card variant="base">
                <h3 className="text-lg font-bold text-on-surface">Base Card</h3>
                <p className="text-on-surface-variant mt-2">Basic card variant</p>
              </Card>
              <Card variant="elevated">
                <h3 className="text-lg font-bold text-on-surface">Elevated Card</h3>
                <p className="text-on-surface-variant mt-2">Elevated card variant</p>
              </Card>
              <Card variant="outlined">
                <h3 className="text-lg font-bold text-on-surface">Outlined Card</h3>
                <p className="text-on-surface-variant mt-2">Outlined card variant</p>
              </Card>
              <Card variant="flat">
                <h3 className="text-lg font-bold text-on-surface">Flat Card</h3>
                <p className="text-on-surface-variant mt-2">Flat card variant</p>
              </Card>
            </div>
          </section>

          {/* Badges Section */}
          <section>
            <h2 className="text-2xl font-bold text-on-surface mb-4">Badges</h2>
            <Card variant="elevated">
              <div className="space-y-4">
                <div className="flex flex-wrap gap-3">
                  <Badge>Default</Badge>
                  <Badge variant="primary">Primary</Badge>
                  <Badge variant="success">Success</Badge>
                  <Badge variant="warning">Warning</Badge>
                  <Badge variant="danger">Danger</Badge>
                  <Badge variant="info">Info</Badge>
                </div>

                <div className="flex flex-wrap gap-3">
                  <Badge size="sm">Small</Badge>
                  <Badge size="md">Medium</Badge>
                  <Badge size="lg">Large</Badge>
                </div>
              </div>
            </Card>
          </section>

          {/* Alerts Section */}
          <section>
            <h2 className="text-2xl font-bold text-on-surface mb-4">Alerts</h2>
            <Card variant="elevated">
              <div className="space-y-3">
                <Alert variant="info">
                  This is an informational alert
                </Alert>
                <Alert variant="success">
                  Operation completed successfully
                </Alert>
                <Alert variant="warning">
                  Be careful with this action
                </Alert>
                <Alert variant="error" onClose={() => setAlertOpen(false)}>
                  Something went wrong
                </Alert>
              </div>
            </Card>
          </section>

          {/* Spinner Section */}
          <section>
            <h2 className="text-2xl font-bold text-on-surface mb-4">Spinners</h2>
            <Card variant="elevated">
              <div className="flex flex-wrap gap-8">
                <div className="flex flex-col items-center gap-2">
                  <Spinner size="sm" />
                  <span className="text-sm text-on-surface-variant">Small</span>
                </div>
                <div className="flex flex-col items-center gap-2">
                  <Spinner size="md" />
                  <span className="text-sm text-on-surface-variant">Medium</span>
                </div>
                <div className="flex flex-col items-center gap-2">
                  <Spinner size="lg" />
                  <span className="text-sm text-on-surface-variant">Large</span>
                </div>
              </div>
            </Card>
          </section>

          {/* Avatar Section */}
          <section>
            <h2 className="text-2xl font-bold text-on-surface mb-4">Avatars</h2>
            <Card variant="elevated">
              <div className="flex flex-wrap gap-6">
                <div className="flex flex-col items-center gap-2">
                  <Avatar name="Juan Pérez" size="xs" />
                  <span className="text-sm text-on-surface-variant">XS</span>
                </div>
                <div className="flex flex-col items-center gap-2">
                  <Avatar name="María García" size="sm" />
                  <span className="text-sm text-on-surface-variant">SM</span>
                </div>
                <div className="flex flex-col items-center gap-2">
                  <Avatar name="Carlos López" size="md" />
                  <span className="text-sm text-on-surface-variant">MD</span>
                </div>
                <div className="flex flex-col items-center gap-2">
                  <Avatar name="Ana Martínez" size="lg" />
                  <span className="text-sm text-on-surface-variant">LG</span>
                </div>
                <div className="flex flex-col items-center gap-2">
                  <Avatar name="Pedro Rodríguez" size="xl" />
                  <span className="text-sm text-on-surface-variant">XL</span>
                </div>
              </div>
            </Card>
          </section>

          {/* TextArea Section */}
          <section>
            <h2 className="text-2xl font-bold text-on-surface mb-4">TextArea</h2>
            <Card variant="elevated">
              <div className="space-y-4">
                <TextArea
                  label="Description"
                  placeholder="Enter your description..."
                  rows={4}
                />
                <TextArea
                  label="With Max Length"
                  placeholder="Max 100 characters"
                  maxLength={100}
                  rows={3}
                />
                <TextArea
                  label="Required Field"
                  placeholder="This is required"
                  required
                  rows={3}
                />
              </div>
            </Card>
          </section>

          {/* Modal Section */}
          <section>
            <h2 className="text-2xl font-bold text-on-surface mb-4">Modal</h2>
            <Card variant="elevated">
              <Button onClick={() => setModalOpen(true)}>Open Modal</Button>
            </Card>

            <Modal
              isOpen={modalOpen}
              onClose={() => setModalOpen(false)}
              title="Example Modal"
              size="md"
            >
              <p className="mb-4 text-on-surface">
                This is a sample modal content. You can put any content here.
              </p>
              <div className="flex gap-2 justify-end">
                <Button variant="outline" onClick={() => setModalOpen(false)}>
                  Cancel
                </Button>
                <Button onClick={() => setModalOpen(false)}>
                  Accept
                </Button>
              </div>
            </Modal>
          </section>

          {/* FileUpload Section */}
          <section>
            <h2 className="text-2xl font-bold text-on-surface mb-4">File Upload</h2>
            <Card variant="elevated">
              <FileUpload
                accept=".pdf,.docx,.doc,.xlsx"
                label="Upload Documents"
                description="Drag and drop your files here"
              />
            </Card>
          </section>
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-surface-container border-t border-outline-variant mt-12">
        <div className="max-w-6xl mx-auto p-8 text-center text-on-surface-variant">
          <p>
            Prisma UI Lib v1.0.0 - Componentes UI para el proyecto P.R.I.S.M.A
          </p>
        </div>
      </footer>
    </div>
  );
};

export default App;
