import { useState } from 'react'
import { getCategories, createCategory, updateCategory, deleteCategory } from '../../api/inventory.js'
import { useFetch } from '../../hooks/useFetch.js'
import { PageLoader } from '../../components/common/Spinner.jsx'
import Modal from '../../components/common/Modal.jsx'
import ImageUpload from '../../components/common/ImageUpload.jsx'

const EMPTY_FORM = { name: '', parent: '', image_url: '', is_active: true, sort_order: 1 }

export default function CategoriesPage() {
  const { data: categories, loading, refetch } = useFetch(getCategories)
  const [modal, setModal] = useState(false)
  const [editing, setEditing] = useState(null)
  const [form, setForm] = useState(EMPTY_FORM)
  const [saving, setSaving] = useState(false)

  const openCreate = () => { setEditing(null); setForm(EMPTY_FORM); setModal(true) }
  const openEdit = (cat) => { setEditing(cat); setForm({ name: cat.name, parent: cat.parent || '', image_url: cat.image_url, is_active: cat.is_active, sort_order: cat.sort_order }); setModal(true) }

  const save = async () => {
    setSaving(true)
    try {
      // console.log('Saving category with data:', form)
      console.log('Editing category:', editing)
      editing ? await updateCategory(editing.id, form) : await createCategory(form)
      refetch(); setModal(false)
    } finally { setSaving(false) }
  }

  // Flatten tree for parent select
  const flat = categories ? categories.flatMap((c) => [c, ...(c.children || [])]) : []

  if (loading) return <PageLoader />

  const renderTree = (cats, depth = 0) =>
    cats.map((cat) => (
      <div key={cat.id}>
        <div className={`flex items-center justify-between py-2.5 px-4 hover:bg-surface-2/50 rounded-lg ${depth > 0 ? 'ml-6' : ''}`}>
          <div className="flex items-center gap-3">
            {cat.image_url && <img src={cat.image_url} className="w-8 h-8 rounded-lg object-cover" alt="" />}
            <span className="text-sm text-white">{cat.name}</span>
            <span className={`badge ${cat.is_active ? 'text-success bg-success/10' : 'text-muted bg-surface-3'}`}>{cat.is_active ? 'Active' : 'Hidden'}</span>
          </div>
          <button className="text-xs text-accent hover:underline" onClick={() => openEdit(cat)}>Edit</button>
        </div>
        {cat.children?.length > 0 && renderTree(cat.children, depth + 1)}
      </div>
    ))

  return (
    <div className="max-w-2xl space-y-4">
      <div className="page-header">
        <h1 className="page-title">Categories</h1>
        <button className="btn-primary" onClick={openCreate}>+ New Category</button>
      </div>

      <div className="card">{renderTree(categories || [])}</div>

      <Modal open={modal} onClose={() => setModal(false)} title={editing ? 'Edit Category' : 'New Category'}>
        <div className="space-y-4">
          <div>
            <label className="label">Name</label>
            <input className="input" value={form.name} onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))} />
          </div>
          <div>
            <label className="label">Parent Category</label>
            <select className="input" value={form.parent} onChange={(e) => setForm((f) => ({ ...f, parent: e.target.value }))}>
              <option value="">— Root Category —</option>
              {flat.filter((c) => !c.parent).map((c) => (
                <option key={c.id} value={c.id}>{c.name}</option>
              ))}
            </select>
          </div>
          <div>
            <label className="label">Image</label>
            <ImageUpload folder="kapore/categories" currentUrl={form.image_url} onUpload={(url) => setForm((f) => ({ ...f, image_url: url }))} />
          </div>
          <div className="flex items-center gap-3">
            <input type="checkbox" checked={form.is_active} onChange={(e) => setForm((f) => ({ ...f, is_active: e.target.checked }))} />
            <label className="text-sm text-white">Active</label>
          </div>
          <div className="flex gap-3 justify-end">
            <button className="btn-ghost" onClick={() => setModal(false)}>Cancel</button>
            <button className="btn-primary" onClick={save} disabled={saving}>{saving ? 'Saving…' : 'Save'}</button>
          </div>
        </div>
      </Modal>
    </div>
  )
}
