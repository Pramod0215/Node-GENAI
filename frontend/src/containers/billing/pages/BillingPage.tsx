import React, { useState, useEffect } from 'react';
import type { Invoice } from '@/types';
import { useBilling } from '../hooks/useBilling';
import { formatCurrency, formatDate } from '@/utils/helpers';

const BillingPage: React.FC = () => {
  const [isLoading, setIsLoading] = useState(false);
  const [filterStatus, setFilterStatus] = useState<'all' | 'pending' | 'paid' | 'overdue'>('all');
  const { invoices, setInvoices, updateInvoice } = useBilling();

  useEffect(() => {
    fetchInvoices();
  }, []);

  const fetchInvoices = async () => {
    setIsLoading(true);
    try {
      // Simulate API call
      const mockInvoices: Invoice[] = [
        {
          id: '1',
          patientId: '1',
          appointmentId: '1',
          amount: 150.0,
          description: 'Consultation Fee',
          issueDate: new Date().toISOString().split('T')[0],
          dueDate: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
          paymentStatus: 'pending',
          items: [
            {
              id: '1',
              description: 'Doctor Consultation',
              quantity: 1,
              rate: 150.0,
              total: 150.0,
            },
          ],
        },
      ];
      setInvoices(mockInvoices);
    } catch (error) {
      console.error('Failed to fetch invoices:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const filteredInvoices = invoices.filter(
    (invoice) => filterStatus === 'all' || invoice.paymentStatus === filterStatus
  );

  const totalAmount = filteredInvoices.reduce((sum, inv) => sum + inv.amount, 0);
  const pendingAmount = filteredInvoices
    .filter((inv) => inv.paymentStatus === 'pending')
    .reduce((sum, inv) => sum + inv.amount, 0);

  const handleMarkAsPaid = (invoiceId: string) => {
    const invoice = invoices.find((inv) => inv.id === invoiceId);
    if (invoice) {
      updateInvoice({ ...invoice, paymentStatus: 'paid' });
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-gray-800">Billing</h1>
        <p className="text-gray-600 mt-2">Manage invoices and payments</p>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white rounded-lg shadow-md p-6 border-l-4 border-blue-600">
          <p className="text-gray-600 text-sm font-medium">Total Amount</p>
          <p className="text-3xl font-bold text-gray-800 mt-2">{formatCurrency(totalAmount)}</p>
        </div>
        <div className="bg-white rounded-lg shadow-md p-6 border-l-4 border-orange-600">
          <p className="text-gray-600 text-sm font-medium">Pending Payment</p>
          <p className="text-3xl font-bold text-gray-800 mt-2">{formatCurrency(pendingAmount)}</p>
        </div>
        <div className="bg-white rounded-lg shadow-md p-6 border-l-4 border-green-600">
          <p className="text-gray-600 text-sm font-medium">Total Invoices</p>
          <p className="text-3xl font-bold text-gray-800 mt-2">{filteredInvoices.length}</p>
        </div>
      </div>

      {/* Filter Tabs */}
      <div className="bg-white rounded-lg shadow-md p-4 flex gap-2 flex-wrap">
        {(['all', 'pending', 'paid', 'overdue'] as const).map((status) => (
          <button
            key={status}
            onClick={() => setFilterStatus(status)}
            className={`px-4 py-2 rounded-lg font-semibold transition-colors capitalize ${
              filterStatus === status
                ? 'bg-blue-600 text-white'
                : 'bg-gray-100 text-gray-800 hover:bg-gray-200'
            }`}
          >
            {status}
          </button>
        ))}
      </div>

      {/* Invoices Table */}
      <div className="bg-white rounded-lg shadow-md overflow-hidden">
        {isLoading ? (
          <div className="p-6 text-center text-gray-600">Loading invoices...</div>
        ) : filteredInvoices.length > 0 ? (
          <table className="w-full">
            <thead className="bg-gray-100 border-b border-gray-200">
              <tr>
                <th className="px-6 py-4 text-left text-sm font-semibold text-gray-800">Invoice ID</th>
                <th className="px-6 py-4 text-left text-sm font-semibold text-gray-800">Patient ID</th>
                <th className="px-6 py-4 text-left text-sm font-semibold text-gray-800">Amount</th>
                <th className="px-6 py-4 text-left text-sm font-semibold text-gray-800">Issue Date</th>
                <th className="px-6 py-4 text-left text-sm font-semibold text-gray-800">Status</th>
                <th className="px-6 py-4 text-left text-sm font-semibold text-gray-800">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredInvoices.map((invoice) => (
                <tr key={invoice.id} className="border-b border-gray-200 hover:bg-gray-50">
                  <td className="px-6 py-4 font-semibold text-gray-800">{invoice.id}</td>
                  <td className="px-6 py-4 text-gray-600">{invoice.patientId}</td>
                  <td className="px-6 py-4 font-semibold text-gray-800">
                    {formatCurrency(invoice.amount)}
                  </td>
                  <td className="px-6 py-4 text-gray-600">{formatDate(invoice.issueDate)}</td>
                  <td className="px-6 py-4">
                    <span
                      className={`px-4 py-2 rounded-full font-semibold text-sm capitalize ${
                        invoice.paymentStatus === 'paid'
                          ? 'bg-green-100 text-green-700'
                          : invoice.paymentStatus === 'pending'
                          ? 'bg-orange-100 text-orange-700'
                          : 'bg-red-100 text-red-700'
                      }`}
                    >
                      {invoice.paymentStatus}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    {invoice.paymentStatus === 'pending' && (
                      <button
                        onClick={() => handleMarkAsPaid(invoice.id)}
                        className="text-green-600 hover:text-green-800 font-semibold text-sm"
                      >
                        Mark as Paid
                      </button>
                    )}
                    <span className="mx-2 text-gray-400">|</span>
                    <button className="text-blue-600 hover:text-blue-800 font-semibold text-sm">
                      View
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        ) : (
          <div className="p-6 text-center text-gray-600">No invoices found</div>
        )}
      </div>
    </div>
  );
};

export default BillingPage;
