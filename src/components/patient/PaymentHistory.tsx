import React, { useState, useEffect } from 'react';
import { useAuth } from '../../context/AuthContext';
import { Payment } from '../../types';
import { getPaymentsByPatientId } from '../../utils/paymentStorage';

const PaymentHistory: React.FC = () => {
  const { currentUser } = useAuth();
  const [payments, setPayments] = useState<Payment[]>([]);
  const [filter, setFilter] = useState<'all' | 'pending' | 'paid' | 'refunded'>('all');

  useEffect(() => {
    if (currentUser) {
      loadPayments();
    }
  }, [currentUser, filter]);

  const loadPayments = () => {
    if (currentUser) {
      let patientPayments = getPaymentsByPatientId(currentUser.id);
      
      if (filter !== 'all') {
        patientPayments = patientPayments.filter(p => p.status === filter);
      }

      setPayments(patientPayments.sort((a, b) => new Date(b.paymentDate).getTime() - new Date(a.paymentDate).getTime()));
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'paid': return 'bg-green-500/20 text-green-300 border border-green-500/30';
      case 'pending': return 'bg-yellow-500/20 text-yellow-300 border border-yellow-500/30';
      case 'refunded': return 'bg-blue-500/20 text-blue-300 border border-blue-500/30';
      default: return 'bg-black/20 backdrop-blur-sm text-white';
    }
  };

  const getPaymentMethodIcon = (method: string) => {
    switch (method) {
      case 'card': return '💳';
      case 'cash': return '💵';
      case 'online': return '🌐';
      case 'insurance': return '🏥';
      default: return '💰';
    }
  };

  const totalPaid = payments.filter(p => p.status === 'paid').reduce((sum, p) => sum + p.amount, 0);
  const totalPending = payments.filter(p => p.status === 'pending').reduce((sum, p) => sum + p.amount, 0);

  return (
    <div className="p-3 sm:p-4 md:p-6 lg:p-8 max-w-7xl w-full mx-auto animate-fadeIn">
      <div className="flex justify-between items-center mb-8">
        <h2 className="text-white text-2xl font-bold bg-gradient-to-r from-red-600 to-red-800 bg-clip-text text-transparent">Payment History</h2>
        <select
          value={filter}
          onChange={(e) => setFilter(e.target.value as any)}
          className="px-3 sm:px-4 py-2 sm:py-2.5 touch-target border-2 border-red-500/30 rounded-lg focus:outline-none focus:border-green-500"
        >
          <option value="all">All Payments</option>
          <option value="pending">Pending</option>
          <option value="paid">Paid</option>
          <option value="refunded">Refunded</option>
        </select>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
        <div className="glass-diamond p-6 rounded-xl shadow-lg border border-red-500/20">
          <div className="text-sm text-white mb-1">Total Paid</div>
          <div className="text-3xl font-bold text-red-600">${totalPaid.toFixed(2)}</div>
        </div>
        <div className="glass-diamond p-6 rounded-xl shadow-lg border border-red-500/20">
          <div className="text-sm text-white mb-1">Pending Payments</div>
          <div className="text-3xl font-bold text-yellow-600">${totalPending.toFixed(2)}</div>
        </div>
      </div>

      <div className="space-y-4">
        {payments.map(payment => (
          <div key={payment.id} className="glass-diamond p-6 rounded-xl shadow-lg border border-red-500/20">
            <div className="flex justify-between items-start mb-4">
              <div>
                <h4 className="text-white text-lg font-bold">{payment.description}</h4>
                <p className="text-white text-sm">
                  {new Date(payment.paymentDate).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}
                </p>
              </div>
              <div className="text-right">
                <div className="text-2xl font-bold text-white mb-2">
                  ${payment.amount.toFixed(2)}
                </div>
                <div className="flex items-center gap-2">
                  <span className={`px-3 py-1 rounded-full text-sm font-semibold ${getStatusColor(payment.status)}`}>
                    {payment.status}
                  </span>
                  <span className="text-2xl">{getPaymentMethodIcon(payment.method)}</span>
                </div>
              </div>
            </div>
            {payment.transactionId && (
              <div className="text-sm text-white">
                Transaction ID: {payment.transactionId}
              </div>
            )}
          </div>
        ))}
        {payments.length === 0 && (
          <div className="text-center py-12 text-white">
            <p>No payment records found.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default PaymentHistory;
