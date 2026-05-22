'use client';

import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Button } from '../Button/Button';
import { useToast } from '../Toast/Toast';
import styles from './ContactForm.module.css';

const schema = z.object({
  name: z.string().min(2, 'Nome deve ter ao menos 2 caracteres'),
  phone: z.string().min(10, 'Telefone inválido').max(15, 'Telefone inválido'),
  service: z.string().min(1, 'Selecione um serviço'),
  message: z.string().min(10, 'Mensagem muito curta — descreva um pouco mais'),
});

type FormData = z.infer<typeof schema>;

export function ContactForm() {
  const { toast } = useToast();
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<FormData>({ resolver: zodResolver(schema) });

  const onSubmit = async (data: FormData) => {
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });
      if (!res.ok) throw new Error();
      toast('success', 'Mensagem enviada! Retornaremos em breve.');
      reset();
    } catch {
      toast('error', 'Erro ao enviar. Tente novamente.');
    }
  };

  return (
    <form className={styles.form} onSubmit={handleSubmit(onSubmit)} noValidate>
      {/* honeypot — hidden from users, filled by bots */}
      <input
        type="text"
        aria-hidden
        tabIndex={-1}
        autoComplete="off"
        name="_hp"
        style={{ display: 'none' }}
      />

      <div className={styles.row}>
        <div className={styles.field}>
          <label htmlFor="name" className={styles.label}>
            Nome <span aria-hidden>*</span>
          </label>
          <input
            id="name"
            type="text"
            placeholder="Seu nome completo"
            autoComplete="name"
            className={[styles.input, errors.name && styles.inputError].filter(Boolean).join(' ')}
            {...register('name')}
          />
          {errors.name && (
            <span className={styles.error} role="alert">
              {errors.name.message}
            </span>
          )}
        </div>

        <div className={styles.field}>
          <label htmlFor="phone" className={styles.label}>
            Telefone / WhatsApp <span aria-hidden>*</span>
          </label>
          <input
            id="phone"
            type="tel"
            placeholder="(11) 99999-9999"
            autoComplete="tel"
            className={[styles.input, errors.phone && styles.inputError].filter(Boolean).join(' ')}
            {...register('phone')}
          />
          {errors.phone && (
            <span className={styles.error} role="alert">
              {errors.phone.message}
            </span>
          )}
        </div>
      </div>

      <div className={styles.field}>
        <label htmlFor="service" className={styles.label}>
          Serviço de Interesse <span aria-hidden>*</span>
        </label>
        <select
          id="service"
          className={[styles.input, styles.select, errors.service && styles.inputError]
            .filter(Boolean)
            .join(' ')}
          {...register('service')}
          defaultValue=""
        >
          <option value="" disabled>
            Selecione um serviço
          </option>
          <option value="repintura">Repintura</option>
          <option value="envelopamento">Envelopamento</option>
          <option value="polimento">Polimento Cristalizado</option>
          <option value="customizacao">Customização</option>
        </select>
        {errors.service && (
          <span className={styles.error} role="alert">
            {errors.service.message}
          </span>
        )}
      </div>

      <div className={styles.field}>
        <label htmlFor="message" className={styles.label}>
          Mensagem <span aria-hidden>*</span>
        </label>
        <textarea
          id="message"
          rows={5}
          placeholder="Descreva o que você precisa, o modelo do veículo e qualquer detalhe relevante..."
          className={[styles.input, styles.textarea, errors.message && styles.inputError]
            .filter(Boolean)
            .join(' ')}
          {...register('message')}
        />
        {errors.message && (
          <span className={styles.error} role="alert">
            {errors.message.message}
          </span>
        )}
      </div>

      <div className={styles.submit}>
        <Button type="submit" variant="primary" loading={isSubmitting}>
          {isSubmitting ? 'Enviando...' : 'Enviar Mensagem'}
        </Button>
      </div>
    </form>
  );
}
