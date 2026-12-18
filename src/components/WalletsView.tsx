import React, { useState } from 'react';
import { ArrowLeftRight, Pencil, Plus, Trash2, Wallet as WalletIcon, X } from 'lucide-react';
import { IconKey, Wallet, WalletType } from '../types/finance';
import {
  computeTotalBalance,
  formatRupiah,
  maskAccountNumber,
  parseThousandDigits,
} from '../utils/finance';
import { CategoryIcon } from './CategoryIcon';
import { ConfirmDialog } from './ConfirmDialog';
import { CurrencyInput } from './CurrencyInput';
import { ModalPortal } from './ModalPortal';

interface WalletsViewProps {
  wallets: Wallet[];
  hideBalances: boolean;
  onAddWallet: (wallet: Omit<Wallet, 'id'>) => void;
  onUpdateWallet: (id: string, patch: Partial<Omit<Wallet, 'id'>>) => void;
  onDeleteWallet: (id: string) => void;
  onOpenTransfer: () => void;
}

const WALLET_TYPE_OPTIONS: Array<{ value: WalletType; label: string; icon: IconKey }> = [
  { value: 'bank', label: 'Rekening Bank', icon: 'landmark' },
  { value: 'ewallet', label: 'Dompet Digital (E-Wallet)', icon: 'smartphone' },
  { value: 'cash', label: 'Tunai', icon: 'wallet' },
  { value: 'savings', label: 'Tabungan / Investasi', icon: 'piggy-bank' },
];

const WALLET_COLORS = ['#0284C7', '#059669', '#D97706', '#0F766E', '#7C3AED', '#E11D48'];

export function WalletsView({
  wallets,
  hideBalances,
  onAddWallet,
  onUpdateWallet,
  onDeleteWallet,
  onOpenTransfer,
}: WalletsViewProps) {
  const [modalOpen, setModalOpen] = useState(false);
  const [editingWallet, setEditingWallet] = useState<Wallet | null>(null);
  const [name, setName] = useState('');
  const [type, setType] = useState<WalletType>('bank');
  const [balance, setBalance] = useState('0');
  const [color, setColor] = useState(WALLET_COLORS[0]);
  const [accountNumber, setAccountNumber] = useState('');
  const [error, setError] = useState('');
  const [deleteTarget, setDeleteTarget] = useState<Wallet | null>(null);
  const [pendingSave, setPendingSave] = useState<Omit<Wallet, 'id'> | null>(null);

  const totalBalance = computeTotalBalance(wallets);

  const openAdd = () => {
    setEditingWallet(null);
    setName('');
    setType('bank');
    setBalance('0');
    setColor(WALLET_COLORS[0]);
    setAccountNumber('');
    setError('');
    setModalOpen(true);
  };

  const openEdit = (w: Wallet) => {
    setEditingWallet(w);
    setName(w.name);
    setType(w.type);
    setBalance(String(w.balance));
    setColor(w.color);
    setAccountNumber(w.accountNumber || '');
    setError('');
    setModalOpen(true);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) {
      setError('Nama dompet wajib diisi.');
      return;
    }
    const numericBalance = parseThousandDigits(balance, true);
    const icon = WALLET_TYPE_OPTIONS.find((o) => o.value === type)?.icon || 'wallet';

    setPendingSave({
      name: name.trim(),
      type,
      balance: numericBalance,
      color,
      icon,
      accountNumber: accountNumber.trim() || undefined,
    });
  };

  const handleConfirmSave = () => {
    if (!pendingSave) return;
    if (editingWallet) {
      onUpdateWallet(editingWallet.id, pendingSave);
    } else {
      onAddWallet(pendingSave);
    }
    setPendingSave(null);
    setModalOpen(false);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3.5">
        <div className="flex items-center gap-3.5">
          <span className="w-10 h-10 rounded-xl bg-[#38BDF8] text-black border-2 border-black dark:border-neutral-200 nb-shadow-xs flex items-center justify-center shrink-0">
            <WalletIcon className="w-5 h-5" />
          </span>
          <div>
            <h1 className="text-xl font-display font-extrabold text-black dark:text-white">Dompet &amp; Rekening</h1>
            <p className="text-sm font-medium text-neutral-600 dark:text-neutral-400 mt-0.5">
              Total saldo di seluruh rekening:{' '}
              <span className="font-extrabold font-mono text-black dark:text-white tabular-nums">
                {formatRupiah(totalBalance, hideBalances)}
              </span>
            </p>
          </div>
        </div>
        <div className="flex flex-wrap items-center gap-2.5 shrink-0">
          <button
            type="button"
            onClick={onOpenTransfer}
            className="btn-press h-10 inline-flex items-center gap-2 px-4 rounded-xl border-2 border-black dark:border-neutral-200 bg-white dark:bg-neutral-900 text-black dark:text-white hover:bg-[#FDE047] hover:text-black dark:hover:text-black nb-shadow-xs text-xs sm:text-sm font-bold whitespace-nowrap"
          >
            <ArrowLeftRight className="w-4 h-4" />
            <span>Transfer Saldo</span>
          </button>
          <button
            type="button"
            onClick={openAdd}
            className="btn-press h-10 inline-flex items-center gap-2 px-4 rounded-xl bg-[#34D399] hover:bg-[#10B981] text-black border-2 border-black dark:border-neutral-200 nb-shadow-xs text-xs sm:text-sm font-extrabold whitespace-nowrap"
          >
            <Plus className="w-4 h-4 stroke-[2.5]" />
            <span>Tambah Dompet</span>
          </button>
        </div>
      </div>

      {wallets.length === 0 ? (
        <div className="bg-white dark:bg-neutral-950 nb-card rounded-2xl p-10 text-center space-y-3">
          <p className="text-sm font-bold text-neutral-700 dark:text-neutral-300">
            Belum ada dompet atau rekening yang ditambahkan.
          </p>
          <button
            type="button"
            onClick={openAdd}
            className="btn-press h-10 inline-flex items-center gap-2 px-4 rounded-xl bg-[#34D399] hover:bg-[#10B981] text-black border-2 border-black dark:border-neutral-200 nb-shadow-xs text-sm font-extrabold"
          >
            <Plus className="w-4 h-4 stroke-[2.5]" />
            <span>Tambah Dompet Pertama</span>
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-5 items-stretch">
          {wallets.map((w) => {
            const share = totalBalance > 0 ? Math.round((w.balance / totalBalance) * 100) : 0;
            const typeLabel =
              WALLET_TYPE_OPTIONS.find((o) => o.value === w.type)?.label || 'Dompet';

            return (
              <div
                key={w.id}
                className="interactive-card bg-white dark:bg-neutral-950 nb-card rounded-2xl p-5 sm:p-6 h-full flex flex-col justify-between gap-4"
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-center gap-3.5 min-w-0">
                    <span
                      className="w-11 h-11 rounded-xl border-2 border-black dark:border-neutral-200 nb-shadow-xs flex items-center justify-center text-white shrink-0"
                      style={{ backgroundColor: w.color }}
                    >
                      <CategoryIcon icon={w.icon} className="w-5 h-5" />
                    </span>
                    <div className="min-w-0">
                      <h2 className="text-base font-display font-extrabold text-black dark:text-white truncate">{w.name}</h2>
                      <div className="text-xs font-semibold text-neutral-600 dark:text-neutral-400 mt-0.5 truncate">
                        {typeLabel}
                        {w.accountNumber
                          ? ` · ${hideBalances ? maskAccountNumber(w.accountNumber) : w.accountNumber}`
                          : ''}
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center gap-1 shrink-0">
                    <button
                      type="button"
                      onClick={() => openEdit(w)}
                      aria-label={`Ubah dompet ${w.name}`}
                      className="btn-press w-9 h-9 rounded-lg border-2 border-transparent hover:border-black dark:hover:border-neutral-200 hover:bg-[#FDE047] hover:text-black flex items-center justify-center text-neutral-600 dark:text-neutral-400"
                    >
                      <Pencil className="w-4 h-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => setDeleteTarget(w)}
                      aria-label={`Hapus dompet ${w.name}`}
                      className="btn-press w-9 h-9 rounded-lg border-2 border-transparent hover:border-black dark:hover:border-neutral-200 hover:bg-[#FB7185] hover:text-black flex items-center justify-center text-neutral-600 dark:text-neutral-400"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>

                <div className="space-y-2.5 pt-3.5 border-t-2 border-black dark:border-neutral-700">
                  <div className="flex items-baseline justify-between gap-2">
                    <span className="text-xs font-bold text-neutral-600 dark:text-neutral-400 shrink-0">Saldo Saat Ini</span>
                    <span className="text-lg sm:text-xl font-extrabold text-black dark:text-white tabular-nums font-mono truncate">
                      {formatRupiah(w.balance, hideBalances)}
                    </span>
                  </div>
                  <div className="h-3 rounded-md border-2 border-black dark:border-neutral-200 bg-neutral-100 dark:bg-neutral-900 overflow-hidden">
                    <div
                      className="h-full border-r-2 border-black dark:border-neutral-200 transition-[width] duration-300 ease-out"
                      style={{ width: `${Math.max(0, Math.min(100, share))}%`, backgroundColor: w.color }}
                    />
                  </div>
                  <div className="flex items-center justify-between text-xs font-bold text-neutral-700 dark:text-neutral-300 tabular-nums">
                    <span>Proporsi saldo</span>
                    <span className="font-mono font-extrabold text-black dark:text-white">{share}%</span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {modalOpen && (
        <ModalPortal onClose={() => setModalOpen(false)}>
          <div
            onClick={(e) => {
              if (e.target === e.currentTarget) setModalOpen(false);
            }}
            className="animate-modal-overlay fixed inset-0 z-50 flex items-center justify-center bg-black/65 dark:bg-black/85 p-3.5 sm:p-5"
            role="dialog"
            aria-modal="true"
            aria-labelledby="wallet-modal-title"
          >
            <div className="animate-modal-panel w-full max-w-md bg-white dark:bg-neutral-950 rounded-2xl nb-card max-h-[90dvh] flex flex-col overflow-hidden">
              <div className="flex items-center justify-between px-5 sm:px-6 py-4 border-b-2 border-black dark:border-neutral-200 bg-[#38BDF8] text-black shrink-0">
                <h2 id="wallet-modal-title" className="text-lg font-display font-extrabold text-black">
                  {editingWallet ? 'Ubah Dompet' : 'Tambah Dompet Baru'}
                </h2>
                <button
                  type="button"
                  onClick={() => setModalOpen(false)}
                  aria-label="Tutup modal dompet"
                  className="btn-press w-9 h-9 rounded-lg border-2 border-black bg-white hover:bg-[#FDE047] text-black flex items-center justify-center"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <form onSubmit={handleSubmit} className="p-5 sm:p-6 space-y-4 overflow-y-auto flex-1">
                <div>
                  <label htmlFor="wal-name" className="block text-xs font-extrabold uppercase tracking-wider text-neutral-700 dark:text-neutral-300 mb-1.5">
                    Nama Dompet / Rekening
                  </label>
                  <input
                    id="wal-name"
                    type="text"
                    maxLength={80}
                    placeholder="Contoh: Bank Mandiri, OVO, Dana"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full h-11 px-3.5 text-sm font-semibold text-black dark:text-white bg-white dark:bg-neutral-900 border-2 border-black dark:border-neutral-300 rounded-xl focus:outline-none focus:bg-[#FFFBEB] dark:focus:bg-neutral-900"
                    required
                  />
                </div>

                <div className="grid grid-cols-1 min-[380px]:grid-cols-2 gap-3">
                  <div>
                    <label htmlFor="wal-type" className="block text-xs font-extrabold uppercase tracking-wider text-neutral-700 dark:text-neutral-300 mb-1.5">
                      Jenis
                    </label>
                    <select
                      id="wal-type"
                      value={type}
                      onChange={(e) => setType(e.target.value as WalletType)}
                      className="w-full h-11 px-3 text-sm font-semibold text-black dark:text-white border-2 border-black dark:border-neutral-300 rounded-xl bg-white dark:bg-neutral-900"
                    >
                      {WALLET_TYPE_OPTIONS.map((o) => (
                        <option key={o.value} value={o.value}>
                          {o.label}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label htmlFor="wal-balance" className="block text-xs font-extrabold uppercase tracking-wider text-neutral-700 dark:text-neutral-300 mb-1.5">
                      Saldo (Rp)
                    </label>
                    <CurrencyInput
                      id="wal-balance"
                      allowNegative
                      value={balance}
                      onValueChange={setBalance}
                      className="w-full h-11 px-3.5 text-sm font-bold font-mono tabular-nums text-black dark:text-white bg-white dark:bg-neutral-900 border-2 border-black dark:border-neutral-300 rounded-xl"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="wal-acc" className="block text-xs font-extrabold uppercase tracking-wider text-neutral-700 dark:text-neutral-300 mb-1.5">
                    Nomor Rekening / Keterangan (Opsional)
                  </label>
                  <input
                    id="wal-acc"
                    type="text"
                    maxLength={40}
                    placeholder="Contoh: •••• 1234"
                    value={accountNumber}
                    onChange={(e) => setAccountNumber(e.target.value)}
                    className="w-full h-11 px-3.5 text-sm font-semibold text-black dark:text-white bg-white dark:bg-neutral-900 border-2 border-black dark:border-neutral-300 rounded-xl"
                  />
                </div>

                <div>
                  <span className="block text-xs font-extrabold uppercase tracking-wider text-neutral-700 dark:text-neutral-300 mb-2">Warna Kartu</span>
                  <div className="flex items-center gap-2.5">
                    {WALLET_COLORS.map((c) => (
                      <button
                        key={c}
                        type="button"
                        aria-label={`Pilih warna ${c}`}
                        onClick={() => setColor(c)}
                        className={`w-8 h-8 rounded-lg border-2 border-black dark:border-neutral-200 transition-transform ${
                          color === c ? 'nb-shadow-xs scale-110 ring-2 ring-black dark:ring-white ring-offset-2 dark:ring-offset-neutral-950' : ''
                        }`}
                        style={{ backgroundColor: c }}
                      />
                    ))}
                  </div>
                </div>

                {error && (
                  <p className="text-xs font-bold text-black bg-[#FB7185] border-2 border-black rounded-lg px-3 py-2">
                    {error}
                  </p>
                )}

                <div className="flex justify-end gap-2.5 pt-2">
                  <button
                    type="button"
                    onClick={() => setModalOpen(false)}
                    className="btn-press h-10 px-4 rounded-xl border-2 border-black dark:border-neutral-200 bg-white dark:bg-neutral-900 text-sm font-bold text-black dark:text-white hover:bg-neutral-100 dark:hover:bg-neutral-800"
                  >
                    Batal
                  </button>
                  <button
                    type="submit"
                    className="btn-press h-10 px-5 rounded-xl border-2 border-black dark:border-neutral-200 nb-shadow-xs text-sm font-extrabold text-black bg-[#34D399] hover:bg-[#10B981]"
                  >
                    Simpan
                  </button>
                </div>
              </form>
            </div>
          </div>
        </ModalPortal>
      )}

      <ConfirmDialog
        isOpen={pendingSave !== null}
        variant="primary"
        title={editingWallet ? 'Simpan Perubahan Dompet?' : 'Tambah Dompet Baru?'}
        description={
          pendingSave
            ? `${editingWallet ? 'Perbarui' : 'Tambahkan'} dompet "${pendingSave.name}" dengan saldo ${formatRupiah(
                pendingSave.balance,
                hideBalances
              )}?`
            : ''
        }
        confirmLabel="Ya, Simpan"
        onCancel={() => setPendingSave(null)}
        onConfirm={handleConfirmSave}
      />

      <ConfirmDialog
        isOpen={deleteTarget !== null}
        title="Hapus Dompet?"
        description={
          deleteTarget
            ? `Anda yakin ingin menghapus dompet "${deleteTarget.name}" dengan saldo ${formatRupiah(
                deleteTarget.balance,
                hideBalances
              )}? Tindakan ini tidak dapat dibatalkan.`
            : ''
        }
        onCancel={() => setDeleteTarget(null)}
        onConfirm={() => {
          if (deleteTarget) {
            onDeleteWallet(deleteTarget.id);
            setDeleteTarget(null);
          }
        }}
      />
    </div>
  );
}
