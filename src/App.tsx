// Importando as ferramentas necessárias:
import { useForm } from 'react-hook-form'; // useForm: Para criar e gerenciar formulários de forma fácil
import './/styles.css'
import { z } from 'zod'; // zod: Para validar os dados do formulário
import { zodResolver } from '@hookform/resolvers/zod'; // zodResolver: Para conectar o zod com o useForm

// Definindo as regras de validação do formulário (Isso é como uma lista de verificação que o formulário deve seguir)
const schema = z.object({
  // Campo senha: deve ter pelo menos 6 caracteres
  password: z.string().min(6, 'A senha precisa ter no mínimo 6 caracteres'),
  
  // Campo de confirmação de senha
  confirmPassword: z.string(),
  
  // Campo quantidade: deve ser um número positivo
  qtd: z.number({
    error: (issue) => {
      if (issue.code === 'invalid_type'){
        if (issue.recived === 'undefined'){
          return {message: 'O campo é obrigatório'}
        }
        return {message: 'Por favor, insira um número válido'}
      }
      return undefined;
    }
  }).positive('Por favor, insira um número maior que 0'),
  // Campo URL: deve ser um endereço web válido
  url: z.string().url('Por favor, insira uma URL válida'),
  
  // Campo de aceite dos termos: deve ser marcado (true/false)
  agreement: z.boolean(),
  
  // Campo de seleção: uma opção deve ser escolhida
  select: z.string(),
  
  // Campo permissão: deve ser 'admin' ou 'user', nada diferente disso
  role: z.enum(['admin', 'user'], {
    error: (issue) => {
      if (issue.code === 'invalid_value'){
        return {message: `Informe 'admin' ou 'user'`}
      }
    }
  })
}).refine((fields) => fields.password === fields.confirmPassword, {
  path: ['confirmPassword'],
  message: 'As senhas precisam ser iguais'
}).refine((fields) => fields.agreement === true, {
  path: ['agreement'],
  message: 'Você precisa concordar com os termos'
}).refine((fields) => fields.select.length, {
  path: ['select'],
  message: 'Você precisa selecionar uma opção'
});

// Criando um tipo que representa a estrutura do nosso formulário
// Isso ajuda o TypeScript a garantir que estamos usando os dados corretamente
type FormProps = z.infer<typeof schema>;

function App() {
  // Configurando o formulário com as regras de validação
  // handleSubmit: função que será chamada quando o formulário for enviado
  // register: função para registrar os campos do formulário
  // errors: objeto que contém os erros de validação
  const { handleSubmit, register, formState: { errors } } = useForm<FormProps>({
    mode: 'all',
    reValidateMode: 'onChange',
    resolver: zodResolver(schema)
  });

  // Função que será executada quando o formulário for enviado
  // Recebe os dados do formulário como parâmetro
  const handleForm = (data: FormProps) => {
    // Por enquanto, só mostra os dados no console
    console.log({ data });
  };

  // Estrutura visual do formulário
  return (
    <>
      <div className='container'>
        <h2>Advanced Forms</h2>

        {/* Formulário que será enviado quando clicar no botão handleSubmit garante que só será enviado se passar nas validações */}
        <form className='forms' onSubmit={handleSubmit(handleForm)}>
          {/* Campo de senha */}
          <label>Senha: </label>
          <input
            {...register('password')}
            type='password'
            placeholder='Informe sua senha'
            className={errors.password ? 'input-error' : ''}
          />
          {errors.password && <span className="error-message">{errors.password.message}</span>}

          {/* Campo para confirmar a senha (deve ser igual ao campo senha) */}
          <label>Confirmação de senha: </label>
          <input
            {...register('confirmPassword')}
            type='password'
            placeholder='Confirme sua senha'
            className={errors.confirmPassword ? 'input-error' : ''}
          />
          {errors.confirmPassword && <span className="error-message">{errors.confirmPassword.message}</span>}

          {/* Campo numérico para quantidade */}
          <label>Quantidade: </label>
          <input
            {...register('qtd', {
              setValueAs: (value: string) => parseInt(value, 10)
            })}
            type='number'
            placeholder='Informe a quantidade'
            className={errors.qtd ? 'input-error' : ''}
          />
          {errors.qtd && <span className="error-message">{errors.qtd.message}</span>}

          {/* Campo para endereço web (URL) */}
          <label>URL: </label>
          <input
            {...register('url')}
            type='url'
            placeholder='Informe a url'
            className={errors.url ? 'input-error' : ''}
          />
          {errors.url && <span className="error-message">{errors.url.message}</span>}

          {/* Campo para tipo de permissão (admin ou user) */}
          <label>Permissão: </label>
          <input
            {...register('role')}
            type='text'
            placeholder='Informe a permissão'
            className={errors.role ? 'input-error' : ''}
          />
          {errors.role && <span className="error-message">{errors.role.message}</span>}

          {/* Menu dropdown para selecionar uma opção */}
          <label>Selecione uma opção:</label>
          <select {...register('select')}>
            <option value="opcao1">Opção 1</option>
            <option value="opcao2">Opção 2</option>
            <option value="opcao3">Opção 3</option>
          </select>
          {errors.select && <span className='error-message'>{errors.select.message}</span>}

          {/* Checkbox para aceitar os termos */}
          <div className="checkbox-container">
            <input 
              type="checkbox" 
              {...register('agreement')}
              id="agreement"
            />
            <label htmlFor="agreement">Concordo com os termos.</label>
          </div>
          {errors.agreement && <span className='error-message'>{errors.agreement.message}</span>}

          <button type='submit'>Enviar</button>
        </form>
      </div>
    </>
  )
}

export default App
